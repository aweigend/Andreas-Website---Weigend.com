// Permanent redirect storage using Vercel Redis (node-redis)
import { createClient } from 'redis'

// Initialize Redis connection
const redis = createClient({
  url: process.env.REDIS_URL
})

// Connect to Redis (for serverless, we'll connect on each operation)
async function ensureConnected() {
  try {
    // For serverless, always check if we can ping
    // If ping fails, the connection is dead and we need to reconnect
    await redis.ping()
  } catch (error) {
    // Connection is dead, reconnect
    console.log('[REDIS] Reconnecting to Redis...')
    try {
      await redis.connect()
    } catch (connectError) {
      console.error('[REDIS] Failed to connect:', connectError)
      throw connectError
    }
  }
}

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

const REDIRECTS_KEY = 'admin_redirects'

// Default redirects to initialize with
const DEFAULT_REDIRECTS: Redirect[] = [
  {
    id: 'zoom-redirect',
    path: 'zoom',
    url: 'https://zoom.us/j/6509065906',
    createdAt: new Date().toISOString()
  }
]

export async function getRedirects(): Promise<Redirect[]> {
  try {
    console.log('[REDIS] Getting redirects...')
    await ensureConnected()
    
    // Try to get redirects from Vercel Redis
    console.log('[REDIS] Fetching from key:', REDIRECTS_KEY)
    const redirectsJson = await redis.get(REDIRECTS_KEY)
    console.log('[REDIS] Raw response:', redirectsJson)
    
    if (redirectsJson) {
      const redirects = JSON.parse(redirectsJson.toString())
      console.log('[REDIS] Parsed redirects:', redirects)
      if (Array.isArray(redirects)) {
        return redirects
      }
    }
    
    // If no redirects found, return empty array (don't auto-initialize)
    // This allows users to delete all redirects if they want
    console.log('[REDIS] No redirects found, returning empty array')
    return []
    
  } catch (error) {
    console.error('[REDIS] Failed to get redirects from Redis:', error)
    // Fallback to empty array if Redis fails
    return []
  }
}

export async function saveRedirects(redirects: Redirect[]): Promise<void> {
  try {
    await ensureConnected()
    
    // Save to Vercel Redis - this persists across deployments!
    await redis.set(REDIRECTS_KEY, JSON.stringify(redirects))
    console.log('Redirects saved permanently to Vercel Redis')
  } catch (error) {
    console.error('Failed to save redirects to Redis:', error)
    throw new Error('Failed to save redirects')
  }
}

export async function addRedirect(path: string, url: string): Promise<Redirect> {
  const redirects = await getRedirects()
  
  // Check if path already exists
  if (redirects.some(r => r.path === path)) {
    throw new Error('Path already exists')
  }
  
  const newRedirect: Redirect = {
    id: Date.now().toString(),
    path,
    url,
    createdAt: new Date().toISOString()
  }
  
  redirects.push(newRedirect)
  await saveRedirects(redirects)
  
  return newRedirect
}

// Function to initialize with default redirects (call this once after Redis setup)
export async function initializeDefaultRedirects(): Promise<void> {
  try {
    await ensureConnected()
    
    const existingRedirectsJson = await redis.get(REDIRECTS_KEY)
    
    // Only initialize if no redirects exist yet
    if (!existingRedirectsJson) {
      await redis.set(REDIRECTS_KEY, JSON.stringify(DEFAULT_REDIRECTS))
      console.log('Initialized with default redirects')
    }
  } catch (error) {
    console.error('Failed to initialize default redirects:', error)
  }
}

export async function deleteRedirect(id: string): Promise<boolean> {
  const redirects = await getRedirects()
  const filteredRedirects = redirects.filter(r => r.id !== id)
  
  if (filteredRedirects.length === redirects.length) {
    return false // Not found
  }
  
  await saveRedirects(filteredRedirects)
  return true
}
