// Permanent redirect storage using Vercel KV
import { kv } from '@vercel/kv'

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
    // Try to get redirects from Vercel KV
    const redirects = await kv.get<Redirect[]>(REDIRECTS_KEY)
    
    if (redirects && Array.isArray(redirects)) {
      return redirects
    }
    
    // If no redirects found, initialize with defaults
    await kv.set(REDIRECTS_KEY, DEFAULT_REDIRECTS)
    return DEFAULT_REDIRECTS
    
  } catch (error) {
    console.error('Failed to get redirects from KV:', error)
    // Fallback to defaults if KV fails
    return DEFAULT_REDIRECTS
  }
}

export async function saveRedirects(redirects: Redirect[]): Promise<void> {
  try {
    // Save to Vercel KV - this persists across deployments!
    await kv.set(REDIRECTS_KEY, redirects)
    console.log('Redirects saved permanently to Vercel KV')
  } catch (error) {
    console.error('Failed to save redirects to KV:', error)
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

export async function deleteRedirect(id: string): Promise<boolean> {
  const redirects = await getRedirects()
  const filteredRedirects = redirects.filter(r => r.id !== id)
  
  if (filteredRedirects.length === redirects.length) {
    return false // Not found
  }
  
  await saveRedirects(filteredRedirects)
  return true
}
