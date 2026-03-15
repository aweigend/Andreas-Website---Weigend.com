import { randomBytes, scrypt, timingSafeEqual, createHash } from 'crypto'
import { promisify } from 'util'
import { getRedisClient } from './redis'

const scryptAsync = promisify(scrypt)

// Redis key prefixes
const RATE_LIMIT_PREFIX = 'rate_limit:'
const AUTH_TOKEN_PREFIX = 'auth_token:'
const SECURITY_LOG_KEY = 'security_logs'
const CSRF_TOKEN_PREFIX = 'csrf_token:'

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  try {
    const [salt, key] = hashedPassword.split(':')
    const keyBuffer = Buffer.from(key, 'hex')
    const derivedKey = (await scryptAsync(password, salt, 32)) as Buffer
    return timingSafeEqual(keyBuffer, derivedKey)
  } catch {
    return false
  }
}

// Hash IP for privacy — derives salt from REDIS_URL so no extra env var needed
function hashIP(ip: string): string {
  const salt = createHash('sha256').update(process.env.REDIS_URL || '').digest('hex')
  return createHash('sha256').update(ip + salt).digest('hex')
}

// Timing-safe plaintext password comparison
export function verifyPasswordPlain(input: string, stored: string): boolean {
  const inputHash = createHash('sha256').update(input).digest()
  const storedHash = createHash('sha256').update(stored).digest()
  return timingSafeEqual(inputHash, storedHash)
}

// --- Rate limiting (Redis-backed) ---

interface RateLimitInfo {
  attempts: number
  blockedUntil?: number
}

export async function isBlocked(ip: string): Promise<{ blocked: boolean; attemptsLeft?: number; blockedUntil?: number }> {
  try {
    const redis = await getRedisClient()
    const key = RATE_LIMIT_PREFIX + hashIP(ip)
    const data = await redis.get(key)

    if (!data) {
      return { blocked: false, attemptsLeft: 5 }
    }

    const info: RateLimitInfo = JSON.parse(data)
    const now = Date.now()

    if (info.blockedUntil && now > info.blockedUntil) {
      await redis.del(key)
      return { blocked: false, attemptsLeft: 5 }
    }

    if (info.blockedUntil && now < info.blockedUntil) {
      return { blocked: true, blockedUntil: info.blockedUntil }
    }

    if (info.attempts >= 5) {
      return { blocked: true, attemptsLeft: 0 }
    }

    return { blocked: false, attemptsLeft: 5 - info.attempts }
  } catch {
    // If Redis fails, allow the request but log it
    return { blocked: false, attemptsLeft: 5 }
  }
}

export async function recordFailedAttempt(ip: string): Promise<void> {
  try {
    const redis = await getRedisClient()
    const key = RATE_LIMIT_PREFIX + hashIP(ip)
    const data = await redis.get(key)

    const info: RateLimitInfo = data ? JSON.parse(data) : { attempts: 0 }
    info.attempts += 1

    if (info.attempts >= 5) {
      info.blockedUntil = Date.now() + 60 * 60 * 1000 // 1 hour
    }

    // Expire after 2 hours regardless
    await redis.set(key, JSON.stringify(info), { EX: 7200 })
  } catch {
    // Rate limiting failure shouldn't break auth
  }
}

export async function clearFailedAttempts(ip: string): Promise<void> {
  try {
    const redis = await getRedisClient()
    await redis.del(RATE_LIMIT_PREFIX + hashIP(ip))
  } catch {
    // Non-critical
  }
}

// --- Token storage (Redis-backed) ---

export function generateSecureToken(): string {
  return randomBytes(32).toString('hex')
}

export async function storeAuthToken(token: string, ip: string): Promise<void> {
  const redis = await getRedisClient()
  const tokenHash = createHash('sha256').update(token).digest('hex')
  await redis.set(AUTH_TOKEN_PREFIX + tokenHash, JSON.stringify({ ip, createdAt: Date.now() }), {
    EX: 86400, // 24 hours
  })
}

export async function verifyAuthToken(token: string, ip: string): Promise<boolean> {
  try {
    const redis = await getRedisClient()
    const tokenHash = createHash('sha256').update(token).digest('hex')
    const data = await redis.get(AUTH_TOKEN_PREFIX + tokenHash)

    if (!data) return false

    const parsed = JSON.parse(data)
    return parsed.ip === ip
  } catch {
    return false
  }
}

export async function revokeAuthToken(token: string): Promise<void> {
  try {
    const redis = await getRedisClient()
    const tokenHash = createHash('sha256').update(token).digest('hex')
    await redis.del(AUTH_TOKEN_PREFIX + tokenHash)
  } catch {
    // Non-critical
  }
}

// --- CSRF tokens (Redis-backed) ---

export function generateCSRFToken(): string {
  return randomBytes(32).toString('hex')
}

export async function storeCSRFToken(sessionToken: string, csrfToken: string): Promise<void> {
  try {
    const redis = await getRedisClient()
    const sessionHash = createHash('sha256').update(sessionToken).digest('hex')
    await redis.set(CSRF_TOKEN_PREFIX + sessionHash, csrfToken, { EX: 86400 })
  } catch {
    // Non-critical
  }
}

export async function verifyCSRFToken(sessionToken: string, csrfToken: string): Promise<boolean> {
  try {
    const redis = await getRedisClient()
    const sessionHash = createHash('sha256').update(sessionToken).digest('hex')
    const stored = await redis.get(CSRF_TOKEN_PREFIX + sessionHash)
    return stored === csrfToken
  } catch {
    return false
  }
}

// --- Security logging (Redis-backed) ---

interface SecurityLog {
  timestamp: string
  event: 'login_attempt' | 'login_success' | 'login_failure' | 'rate_limit_exceeded'
  ip: string
  severity: 'low' | 'medium' | 'high' | 'critical'
}

export async function logSecurityEvent(
  event: SecurityLog['event'],
  ip: string,
  options: { severity?: SecurityLog['severity'] } = {}
): Promise<void> {
  try {
    const redis = await getRedisClient()
    const hashedIP = hashIP(ip)

    const logEntry: SecurityLog = {
      timestamp: new Date().toISOString(),
      event,
      ip: hashedIP,
      severity: options.severity || 'medium',
    }

    // Push to list, trim to last 100 entries
    await redis.lPush(SECURITY_LOG_KEY, JSON.stringify(logEntry))
    await redis.lTrim(SECURITY_LOG_KEY, 0, 99)
    await redis.expire(SECURITY_LOG_KEY, 604800) // 7 days
  } catch {
    // Logging failure shouldn't break the app
  }
}

export async function getSecurityAnalysis(ip: string): Promise<{
  recentAttempts: number
  suspiciousActivity: boolean
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
}> {
  try {
    const redis = await getRedisClient()
    const hashedIP = hashIP(ip)
    const oneHourAgo = Date.now() - 60 * 60 * 1000

    const rawLogs = await redis.lRange(SECURITY_LOG_KEY, 0, 99)
    const logs: SecurityLog[] = rawLogs.map((l) => JSON.parse(l))

    const recentLogs = logs.filter(
      (log) => log.ip === hashedIP && new Date(log.timestamp).getTime() > oneHourAgo
    )

    const recentAttempts = recentLogs.filter((log) => log.event === 'login_failure').length
    const hasHighSeverity = recentLogs.some(
      (log) => log.severity === 'high' || log.severity === 'critical'
    )
    const rapidRequests = recentLogs.length > 10

    let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low'
    let suspiciousActivity = false

    if (hasHighSeverity) {
      riskLevel = 'critical'
      suspiciousActivity = true
    } else if (recentAttempts >= 3 || rapidRequests) {
      riskLevel = 'high'
      suspiciousActivity = true
    } else if (recentAttempts >= 1) {
      riskLevel = 'medium'
    }

    return { recentAttempts, suspiciousActivity, riskLevel }
  } catch {
    return { recentAttempts: 0, suspiciousActivity: false, riskLevel: 'low' }
  }
}
