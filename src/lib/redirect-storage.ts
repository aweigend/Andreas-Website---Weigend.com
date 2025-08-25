// Vercel-compatible redirect storage using environment variables
// Since Vercel serverless functions don't have persistent file system access

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

// For production, we'll need to use a different approach
// Option 1: Use a simple JSON storage in memory (resets on deploy)
// Option 2: Use Vercel KV or another database
// Option 3: Use GitHub API to update a JSON file in the repo

let redirectsCache: Redirect[] = []
let cacheInitialized = false

// Initialize with some default redirects if needed
const DEFAULT_REDIRECTS: Redirect[] = [
  // Zoom redirect that was deleted - recreate it programmatically
  {
    id: 'zoom-redirect',
    path: 'zoom',
    url: 'https://zoom.us/j/6509065906',
    createdAt: new Date().toISOString()
  }
]

export function getRedirects(): Redirect[] {
  if (!cacheInitialized) {
    // Load from environment variable if available (JSON string)
    const envRedirects = process.env.ADMIN_REDIRECTS
    if (envRedirects) {
      try {
        redirectsCache = JSON.parse(envRedirects)
      } catch (error) {
        console.error('Failed to parse ADMIN_REDIRECTS:', error)
        redirectsCache = [...DEFAULT_REDIRECTS]
      }
    } else {
      redirectsCache = [...DEFAULT_REDIRECTS]
    }
    cacheInitialized = true
  }
  
  return redirectsCache
}

export function saveRedirects(redirects: Redirect[]): void {
  // Update the in-memory cache
  redirectsCache = redirects
  
  // Log for admin to manually update environment variable if needed
  console.log('Redirects updated. To persist across deployments, update ADMIN_REDIRECTS environment variable with:', JSON.stringify(redirects))
  
  // Note: In a production setup, you might want to:
  // 1. Use Vercel KV database
  // 2. Use a proper database like Supabase/PlanetScale
  // 3. Use GitHub API to commit changes back to repo
}

export function addRedirect(path: string, url: string): Redirect {
  const redirects = getRedirects()
  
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
  saveRedirects(redirects)
  
  return newRedirect
}

export function deleteRedirect(id: string): boolean {
  const redirects = getRedirects()
  const filteredRedirects = redirects.filter(r => r.id !== id)
  
  if (filteredRedirects.length === redirects.length) {
    return false // Not found
  }
  
  saveRedirects(filteredRedirects)
  return true
}
