import { NextRequest, NextResponse } from 'next/server'
import { verifyAuthToken, verifyCSRFToken } from '../../../lib/security'
import { getClientIP } from '../../../lib/utils'
import { getRedirects, addRedirect, deleteRedirect, initializeDefaultRedirects } from '../../../lib/redirect-storage'

// Reserved paths that cannot be used as redirects
const RESERVED_PATHS = ['admin', 'api', '_next', 'favicon.ico', 'sitemap.xml', 'robots.txt']

// Only allow safe characters in paths
const SAFE_PATH_REGEX = /^[a-zA-Z0-9_-]+$/

async function isAuthenticated(request: NextRequest): Promise<boolean> {
  try {
    const authCookie = request.cookies.get('admin-auth')?.value
    const clientIP = getClientIP(request)

    if (!authCookie) return false

    return await verifyAuthToken(authCookie, clientIP)
  } catch {
    return false
  }
}

async function validateCSRF(request: NextRequest): Promise<boolean> {
  try {
    const authCookie = request.cookies.get('admin-auth')?.value
    const csrfToken = request.headers.get('x-csrf-token')

    if (!authCookie || !csrfToken) return false

    return await verifyCSRFToken(authCookie, csrfToken)
  } catch {
    return false
  }
}

function validateRedirectUrl(url: string): { valid: boolean; error?: string } {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, error: 'Only http and https URLs are allowed' }
    }
    return { valid: true }
  } catch {
    return { valid: false, error: 'Invalid URL' }
  }
}

function validatePath(path: string): { valid: boolean; error?: string } {
  if (!path) {
    return { valid: false, error: 'Path cannot be empty' }
  }
  if (!SAFE_PATH_REGEX.test(path)) {
    return { valid: false, error: 'Path can only contain letters, numbers, hyphens, and underscores' }
  }
  if (RESERVED_PATHS.includes(path.toLowerCase())) {
    return { valid: false, error: 'This path is reserved and cannot be used' }
  }
  return { valid: true }
}

export async function GET(request: NextRequest) {
  try {
    if (!(await isAuthenticated(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await initializeDefaultRedirects()

    const redirects = await getRedirects()
    return NextResponse.json({ redirects })
  } catch {
    return NextResponse.json({ error: 'Failed to get redirects' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAuthenticated(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (!(await validateCSRF(request))) {
      return NextResponse.json({ error: 'Invalid CSRF token' }, { status: 403 })
    }

    const { path, url } = await request.json()

    if (!path || !url) {
      return NextResponse.json({ error: 'Path and URL are required' }, { status: 400 })
    }

    const cleanPath = path.startsWith('/') ? path.slice(1) : path

    const pathValidation = validatePath(cleanPath)
    if (!pathValidation.valid) {
      return NextResponse.json({ error: pathValidation.error }, { status: 400 })
    }

    const urlValidation = validateRedirectUrl(url)
    if (!urlValidation.valid) {
      return NextResponse.json({ error: urlValidation.error }, { status: 400 })
    }

    const newRedirect = await addRedirect(cleanPath, url)
    return NextResponse.json({ redirect: newRedirect })
  } catch (error) {
    // Don't leak internal error details
    const message = error instanceof Error && error.message === 'Path already exists'
      ? 'Path already exists'
      : 'Failed to create redirect'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!(await isAuthenticated(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (!(await validateCSRF(request))) {
      return NextResponse.json({ error: 'Invalid CSRF token' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    const success = await deleteRedirect(id)

    if (!success) {
      return NextResponse.json({ error: 'Redirect not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete redirect' }, { status: 500 })
  }
}
