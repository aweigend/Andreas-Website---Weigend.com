import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'
import { 
  verifyPassword, 
  generateSecureToken, 
  verifySecureToken, 
  logSecurityEvent, 
  getSecurityAnalysis 
} from '../../../lib/security'
import { getClientIP, TIME_CONSTANTS } from '../../../lib/utils'

interface LoginAttempt {
  ip: string
  attempts: number
  lastAttempt: number
  blockedUntil?: number
}

const attemptsPath = join(process.cwd(), 'data', 'login-attempts.json')

function getLoginAttempts(): LoginAttempt[] {
  try {
    if (existsSync(attemptsPath)) {
      const data = readFileSync(attemptsPath, 'utf8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error reading login attempts:', error)
  }
  return []
}

function saveLoginAttempts(attempts: LoginAttempt[]) {
  try {
    writeFileSync(attemptsPath, JSON.stringify(attempts, null, 2))
  } catch (error) {
    console.error('Error saving login attempts:', error)
  }
}





function isBlocked(ip: string): { blocked: boolean; attemptsLeft?: number; blockedUntil?: number } {
  const attempts = getLoginAttempts()
  const userAttempt = attempts.find(a => a.ip === ip)
  
  if (!userAttempt) {
    return { blocked: false, attemptsLeft: 5 }
  }
  
  const now = Date.now()
  const oneHour = 60 * 60 * 1000
  
  // Check if block period has expired
  if (userAttempt.blockedUntil && now > userAttempt.blockedUntil) {
    // Reset attempts
    userAttempt.attempts = 0
    userAttempt.blockedUntil = undefined
    saveLoginAttempts(attempts)
    return { blocked: false, attemptsLeft: 5 }
  }
  
  // Check if currently blocked
  if (userAttempt.blockedUntil && now < userAttempt.blockedUntil) {
    return { blocked: true, blockedUntil: userAttempt.blockedUntil }
  }
  
  // Check if too many attempts
  if (userAttempt.attempts >= 5) {
    return { blocked: true, attemptsLeft: 0 }
  }
  
  return { blocked: false, attemptsLeft: 5 - userAttempt.attempts }
}

function recordFailedAttempt(ip: string): void {
  const attempts = getLoginAttempts()
  let userAttempt = attempts.find(a => a.ip === ip)
  
  if (!userAttempt) {
    userAttempt = { ip, attempts: 0, lastAttempt: Date.now() }
    attempts.push(userAttempt)
  }
  
  userAttempt.attempts += 1
  userAttempt.lastAttempt = Date.now()
  
  // Block for 1 hour after 5 failed attempts
  if (userAttempt.attempts >= 5) {
    userAttempt.blockedUntil = Date.now() + TIME_CONSTANTS.ONE_HOUR
  }
  
  saveLoginAttempts(attempts)
}

function recordSuccessfulLogin(ip: string): void {
  const attempts = getLoginAttempts()
  const filteredAttempts = attempts.filter(a => a.ip !== ip)
  saveLoginAttempts(filteredAttempts)
}

export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request)
  
  try {
    const { password } = await request.json()
    
    // Log the login attempt (minimal data for admin protection)
    logSecurityEvent('login_attempt', clientIP, { 
      severity: 'low' 
    })
    
    // Get security analysis for this IP
    const securityAnalysis = getSecurityAnalysis(clientIP)
    
    // Enhanced blocking logic with security analysis
    const blockStatus = isBlocked(clientIP)
    if (blockStatus.blocked || securityAnalysis.suspiciousActivity) {
      const timeLeft = blockStatus.blockedUntil ? Math.ceil((blockStatus.blockedUntil - Date.now()) / 1000 / 60) : 0
      
      logSecurityEvent('rate_limit_exceeded', clientIP, {
        severity: securityAnalysis.riskLevel === 'critical' ? 'critical' : 'high'
      })
      
      return NextResponse.json(
        { 
          error: `Access temporarily blocked. Please try again in ${timeLeft || 60} minutes.`,
          blocked: true,
          timeLeft: timeLeft || 60
        }, 
        { status: 429 }
      )
    }
    
    // Validate password exists
    const adminPassword = process.env.ADMIN_PASSWORD
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH
    
    if (!adminPassword && !adminPasswordHash) {
      logSecurityEvent('rate_limit_exceeded', clientIP, {
        severity: 'critical'
      })
      console.error('ADMIN_PASSWORD or ADMIN_PASSWORD_HASH environment variable not set')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }
    
    // Verify password (prefer hashed over plain text)
    const passwordValid = adminPasswordHash 
      ? await verifyPassword(password, adminPasswordHash)
      : password === adminPassword
    
    if (!passwordValid) {
      recordFailedAttempt(clientIP)
      const updatedStatus = isBlocked(clientIP)
      
      logSecurityEvent('login_failure', clientIP, {
        severity: updatedStatus.attemptsLeft === 0 ? 'high' : 'medium'
      })
      
      return NextResponse.json({
        error: `Incorrect password. ${updatedStatus.attemptsLeft || 0} attempts remaining.`,
        attemptsLeft: updatedStatus.attemptsLeft || 0
      }, { status: 401 })
    }
    
    // Successful login
    recordSuccessfulLogin(clientIP)
    
    logSecurityEvent('login_success', clientIP, {
      severity: 'low'
    })
    
    // Generate secure auth token
    const authToken = generateSecureToken()
    const tokenWithIP = `${authToken}:${clientIP}`
    
    const response = NextResponse.json({ 
      success: true,
      message: 'Login successful'
    })
    
    // Set secure HTTP-only cookie
    response.cookies.set('admin-auth', Buffer.from(tokenWithIP).toString('base64url'), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: TIME_CONSTANTS.ONE_DAY / 1000, // 24 hours in seconds
      path: '/'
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
    
    // Verify the enhanced auth token
    try {
      const decoded = Buffer.from(authCookie, 'base64url').toString()
      const [token, tokenIP] = decoded.split(':')
      
      // Check if token is valid and from same IP
      if (!verifySecureToken(token) || tokenIP !== clientIP) {
        return NextResponse.json({ authenticated: false }, { status: 401 })
      }
      
      return NextResponse.json({ authenticated: true })
      
    } catch (error) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }
    
  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json({ authenticated: false }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    
    const response = NextResponse.json({ success: true, message: 'Logged out successfully' })
    
    // Clear the auth cookie
    response.cookies.set('admin-auth', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0,
      path: '/'
    })
    
    return response
    
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 })
  }
}
