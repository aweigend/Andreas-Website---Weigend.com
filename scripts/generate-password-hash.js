#!/usr/bin/env node

/**
 * Script to generate a hashed password for the admin dashboard
 * Usage: node scripts/generate-password-hash.js [password]
 * If no password provided, it will prompt for one
 */

const { randomBytes, scrypt } = require('crypto')
const { promisify } = require('util')
const readline = require('readline')

const scryptAsync = promisify(scrypt)

async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const derivedKey = await scryptAsync(password, salt, 32)
  return `${salt}:${derivedKey.toString('hex')}`
}

async function promptPassword() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })
  
  return new Promise((resolve) => {
    rl.question('Enter admin password: ', (password) => {
      rl.close()
      resolve(password)
    })
  })
}

async function main() {
  try {
    let password = process.argv[2]
    
    if (!password) {
      password = await promptPassword()
    }
    
    if (!password || password.length < 8) {
      console.error('Error: Password must be at least 8 characters long')
      process.exit(1)
    }
    
    const hashedPassword = await hashPassword(password)
    
    console.log('\n✅ Password hashed successfully!')
    console.log('\nAdd this to your .env.local file:')
    console.log(`ADMIN_PASSWORD_HASH=${hashedPassword}`)
    console.log('\nNote: Remove ADMIN_PASSWORD from .env.local if you want to use only the hashed version.')
    console.log('\n🔒 Security Benefits:')
    console.log('- Password is never stored in plain text')
    console.log('- Uses cryptographically secure scrypt algorithm')
    console.log('- Includes random salt to prevent rainbow table attacks')
    console.log('- Timing-safe comparison prevents timing attacks')
    
  } catch (error) {
    console.error('Error generating password hash:', error)
    process.exit(1)
  }
}

main()
