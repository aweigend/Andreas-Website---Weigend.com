import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Check if REDIS_URL exists
    const redisUrl = process.env.REDIS_URL
    
    if (!redisUrl) {
      return NextResponse.json({ 
        error: 'REDIS_URL environment variable not found',
        hasRedisUrl: false 
      })
    }
    
    // Try to import and connect to Redis
    const { createClient } = await import('redis')
    const redis = createClient({ url: redisUrl })
    
    await redis.connect()
    
    // Try a simple ping
    const pong = await redis.ping()
    
    // Check if our redirects key exists
    const redirectsExist = await redis.exists('admin_redirects')
    
    await redis.disconnect()
    
    return NextResponse.json({
      success: true,
      hasRedisUrl: true,
      redisUrl: redisUrl.substring(0, 20) + '...', // Show partial URL for security
      ping: pong,
      redirectsKeyExists: redirectsExist === 1,
      message: 'Redis connection successful!'
    })
    
  } catch (error: any) {
    return NextResponse.json({
      error: 'Redis connection failed',
      details: error.message,
      hasRedisUrl: !!process.env.REDIS_URL
    }, { status: 500 })
  }
}
