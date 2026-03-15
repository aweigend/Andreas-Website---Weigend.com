import { NextRequest, NextResponse } from 'next/server'
import {
  verifyPassword,
  verifyPasswordPlain,
  generateSecureToken,
  storeAuthToken,
  verifyAuthToken,
  revokeAuthToken,
  logSecurityEvent,
  getSecurityAnalysis,
  isBlocked,
  recordFailedAttempt,
  clearFailedAttempts,
  generateCSRFToken,
  storeCSRFToken,
} from '../../../lib/security'
import { getClientIP, TIME_CONSTANTS } from '../../../lib/utils'

export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request)

  try {
    const { password } = await request.json()

    await logSecurityEvent('login_attempt', clientIP, { severity: 'low' })

    const securityAnalysis = await getSecurityAnalysis(clientIP)
    const blockStatus = await isBlocked(clientIP)

    if (blockStatus.blocked || securityAnalysis.suspiciousActivity) {
      const timeLeft = blockStatus.blockedUntil
        ? Math.ceil((blockStatus.blockedUntil - Date.now()) / 1000 / 60)
        : 0

      await logSecurityEvent('rate_limit_exceeded', clientIP, {
        severity: securityAnalysis.riskLevel === 'critical' ? 'critical' : 'high',
      })

      return NextResponse.json(
        {
          error: `Access temporarily blocked. Please try again in ${timeLeft || 60} minutes.`,
          blocked: true,
          timeLeft: timeLeft || 60,
        },
        { status: 429 }
      )
    }

    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH
    const adminPassword = process.env.ADMIN_PASSWORD
    if (!adminPasswordHash && !adminPassword) {
      await logSecurityEvent('rate_limit_exceeded', clientIP, { severity: 'critical' })
      console.error('ADMIN_PASSWORD or ADMIN_PASSWORD_HASH environment variable not set')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    // Prefer hashed password, fall back to timing-safe plaintext comparison
    const passwordValid = adminPasswordHash
      ? await verifyPassword(password, adminPasswordHash)
      : verifyPasswordPlain(password, adminPassword!)

    if (!passwordValid) {
      await recordFailedAttempt(clientIP)
      const updatedStatus = await isBlocked(clientIP)

      await logSecurityEvent('login_failure', clientIP, {
        severity: updatedStatus.attemptsLeft === 0 ? 'high' : 'medium',
      })

      return NextResponse.json(
        {
          error: `Incorrect password. ${updatedStatus.attemptsLeft || 0} attempts remaining.`,
          attemptsLeft: updatedStatus.attemptsLeft || 0,
        },
        { status: 401 }
      )
    }

    // Successful login
    await clearFailedAttempts(clientIP)
    await logSecurityEvent('login_success', clientIP, { severity: 'low' })

    // Generate and store auth token server-side
    const authToken = generateSecureToken()
    await storeAuthToken(authToken, clientIP)

    // Generate CSRF token tied to the session
    const csrfToken = generateCSRFToken()
    await storeCSRFToken(authToken, csrfToken)

    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      csrfToken,
    })

    // Set secure HTTP-only cookie with opaque token
    response.cookies.set('admin-auth', authToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: TIME_CONSTANTS.ONE_DAY / 1000,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const clientIP = getClientIP(request)

  try {
    const authCookie = request.cookies.get('admin-auth')?.value

    if (!authCookie) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    const valid = await verifyAuthToken(authCookie, clientIP)
    if (!valid) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    return NextResponse.json({ authenticated: true })
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const authCookie = request.cookies.get('admin-auth')?.value
    if (authCookie) {
      await revokeAuthToken(authCookie)
    }

    const response = NextResponse.json({ success: true, message: 'Logged out successfully' })

    response.cookies.set('admin-auth', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0,
      path: '/',
    })

    return response
  } catch {
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 })
  }
}
