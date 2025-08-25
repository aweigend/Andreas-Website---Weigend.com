import { randomBytes, scrypt, timingSafeEqual } from 'crypto'
import { promisify } from 'util'
import { writeFileSync, readFileSync, existsSync } from 'fs'
import { join } from 'path'

const scryptAsync = promisify(scrypt)

// Security logging interface - minimal data for admin protection only
interface SecurityLog {
  timestamp: string
  event: 'login_attempt' | 'login_success' | 'login_failure' | 'rate_limit_exceeded'
  ip: string // Hashed for privacy
  severity: 'low' | 'medium' | 'high' | 'critical'
}

const securityLogPath = join(process.cwd(), 'data', 'security-logs.json')

// Password hashing functions
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex')
  const derivedKey = (await scryptAsync(password, salt, 32)) as Buffer
  return `${salt}:${derivedKey.toString('hex')}`
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  try {
    const [salt, key] = hashedPassword.split(':')
    const keyBuffer = Buffer.from(key, 'hex')
    const derivedKey = (await scryptAsync(password, salt, 32)) as Buffer
    
    // Use timing-safe comparison to prevent timing attacks
    return timingSafeEqual(keyBuffer, derivedKey)
  } catch (error) {
    console.error('Password verification error:', error)
    return false
  }
}

// Secure token generation
export function generateSecureToken(): string {
  const timestamp = Date.now().toString()
  const random = randomBytes(32).toString('hex')
  const combined = `${timestamp}:${random}`
  return Buffer.from(combined).toString('base64url')
}

export function verifySecureToken(token: string, maxAgeMs: number = 24 * 60 * 60 * 1000): boolean {
  try {
    const decoded = Buffer.from(token, 'base64url').toString()
    const [timestamp] = decoded.split(':')
    const tokenAge = Date.now() - parseInt(timestamp)
    return tokenAge <= maxAgeMs
  } catch (error) {
    return false
  }
}

// Security logging functions - minimal data collection for admin protection only
export function logSecurityEvent(event: SecurityLog['event'], ip: string, options: {
  severity?: SecurityLog['severity']
} = {}): void {
  try {
    const logs = getSecurityLogs()
    
    // Hash IP for privacy while maintaining functionality
    const hashedIP = hashIP(ip)
    
    const logEntry: SecurityLog = {
      timestamp: new Date().toISOString(),
      event,
      ip: hashedIP,
      severity: options.severity || 'medium'
    }
    
    logs.push(logEntry)
    
    // Keep only last 100 logs to minimize data storage
    if (logs.length > 100) {
      logs.splice(0, logs.length - 100)
    }
    
    saveSecurityLogs(logs)
    
    // Console log without storing personal data
    console.log(`[SECURITY] ${logEntry.timestamp} - ${event.toUpperCase()} from ${hashedIP.slice(0, 8)}...`)
    
  } catch (error) {
    console.error('Failed to log security event:', error)
  }
}

// Hash IP for privacy while maintaining rate limiting functionality
function hashIP(ip: string): string {
  const { createHash } = require('crypto')
  return createHash('sha256').update(ip + 'admin-security-salt').digest('hex')
}

function getSecurityLogs(): SecurityLog[] {
  try {
    if (existsSync(securityLogPath)) {
      const data = readFileSync(securityLogPath, 'utf8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error reading security logs:', error)
  }
  return []
}

function saveSecurityLogs(logs: SecurityLog[]): void {
  try {
    writeFileSync(securityLogPath, JSON.stringify(logs, null, 2))
  } catch (error) {
    console.error('Error saving security logs:', error)
  }
}

// Analyze security patterns using hashed IPs for privacy
export function getSecurityAnalysis(ip: string): {
  recentAttempts: number
  suspiciousActivity: boolean
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
} {
  const logs = getSecurityLogs()
  const { ONE_HOUR } = require('./utils').TIME_CONSTANTS
  const now = Date.now()
  const hashedIP = hashIP(ip)
  
  // Get recent logs for this hashed IP
  const recentLogs = logs.filter(log => 
    log.ip === hashedIP && 
    (now - new Date(log.timestamp).getTime()) < ONE_HOUR
  )
  
  const recentAttempts = recentLogs.filter(log => 
    log.event === 'login_failure'
  ).length
  
  const hasHighSeverityEvents = recentLogs.some(log => 
    log.severity === 'high' || log.severity === 'critical'
  )
  
  const rapidRequests = recentLogs.length > 10 // More than 10 requests in an hour
  
  let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low'
  let suspiciousActivity = false
  
  if (hasHighSeverityEvents) {
    riskLevel = 'critical'
    suspiciousActivity = true
  } else if (recentAttempts >= 3 || rapidRequests) {
    riskLevel = 'high'
    suspiciousActivity = true
  } else if (recentAttempts >= 1) {
    riskLevel = 'medium'
  }
  
  return {
    recentAttempts,
    suspiciousActivity,
    riskLevel
  }
}


