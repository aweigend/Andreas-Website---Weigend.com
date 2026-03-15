import { getRedisClient } from './redis'

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

const REDIRECTS_KEY = 'admin_redirects'

const DEFAULT_REDIRECTS: Redirect[] = [
  {
    id: 'zoom-redirect',
    path: 'zoom',
    url: 'https://zoom.us/j/6509065906',
    createdAt: new Date().toISOString(),
  },
]

function isValidRedirect(obj: unknown): obj is Redirect {
  if (typeof obj !== 'object' || obj === null) return false
  const r = obj as Record<string, unknown>
  return (
    typeof r.id === 'string' &&
    typeof r.path === 'string' &&
    typeof r.url === 'string' &&
    typeof r.createdAt === 'string'
  )
}

function parseRedirects(json: string): Redirect[] {
  const parsed = JSON.parse(json)
  if (!Array.isArray(parsed)) return []
  return parsed.filter(isValidRedirect)
}

export async function getRedirects(): Promise<Redirect[]> {
  try {
    const redis = await getRedisClient()
    const redirectsJson = await redis.get(REDIRECTS_KEY)

    if (redirectsJson) {
      return parseRedirects(redirectsJson.toString())
    }

    return []
  } catch {
    return []
  }
}

export async function saveRedirects(redirects: Redirect[]): Promise<void> {
  const redis = await getRedisClient()
  await redis.set(REDIRECTS_KEY, JSON.stringify(redirects))
}

export async function addRedirect(path: string, url: string): Promise<Redirect> {
  const redirects = await getRedirects()

  if (redirects.some((r) => r.path === path)) {
    throw new Error('Path already exists')
  }

  const newRedirect: Redirect = {
    id: Date.now().toString(),
    path,
    url,
    createdAt: new Date().toISOString(),
  }

  redirects.push(newRedirect)
  await saveRedirects(redirects)

  return newRedirect
}

export async function initializeDefaultRedirects(): Promise<void> {
  try {
    const redis = await getRedisClient()
    const existing = await redis.get(REDIRECTS_KEY)

    if (!existing) {
      await redis.set(REDIRECTS_KEY, JSON.stringify(DEFAULT_REDIRECTS))
    }
  } catch {
    // Non-critical
  }
}

export async function deleteRedirect(id: string): Promise<boolean> {
  const redirects = await getRedirects()
  const filtered = redirects.filter((r) => r.id !== id)

  if (filtered.length === redirects.length) {
    return false
  }

  await saveRedirects(filtered)
  return true
}
