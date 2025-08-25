import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'
import { verifySecureToken } from '../../../lib/security'
import { getClientIP } from '../../../lib/utils'

function isAuthenticated(request: NextRequest): boolean {
  try {
    const authCookie = request.cookies.get('admin-auth')?.value
    const clientIP = getClientIP(request)
    
    if (!authCookie) {
      return false
    }
    
    // Verify the enhanced auth token
    const decoded = Buffer.from(authCookie, 'base64url').toString()
    const [token, tokenIP] = decoded.split(':')
    
    // Check if token is valid and from same IP
    return verifySecureToken(token) && tokenIP === clientIP
  } catch (error) {
    return false
  }
}

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

const redirectsPath = join(process.cwd(), 'data', 'redirects.json')

function getRedirects(): Redirect[] {
  try {
    if (existsSync(redirectsPath)) {
      const data = readFileSync(redirectsPath, 'utf8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error reading redirects:', error)
  }
  return []
}

function saveRedirects(redirects: Redirect[]) {
  try {
    writeFileSync(redirectsPath, JSON.stringify(redirects, null, 2))
  } catch (error) {
    console.error('Error saving redirects:', error)
    throw error
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!isAuthenticated(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const redirects = getRedirects()
    return NextResponse.json({ redirects })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get redirects' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAuthenticated(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { path, url } = await request.json()

    if (!path || !url) {
      return NextResponse.json({ error: 'Path and URL are required' }, { status: 400 })
    }

    // Clean the path
    const cleanPath = path.startsWith('/') ? path.slice(1) : path
    
    if (!cleanPath) {
      return NextResponse.json({ error: 'Path cannot be empty' }, { status: 400 })
    }

    // Validate URL
    try {
      new URL(url)
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
    }

    const redirects = getRedirects()

    // Check if path already exists
    if (redirects.some(r => r.path === cleanPath)) {
      return NextResponse.json({ error: 'Path already exists' }, { status: 400 })
    }

    const newRedirect: Redirect = {
      id: Date.now().toString(),
      path: cleanPath,
      url,
      createdAt: new Date().toISOString()
    }

    redirects.push(newRedirect)
    saveRedirects(redirects)

    return NextResponse.json({ redirect: newRedirect })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create redirect' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!isAuthenticated(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    const redirects = getRedirects()
    const filteredRedirects = redirects.filter(r => r.id !== id)

    if (filteredRedirects.length === redirects.length) {
      return NextResponse.json({ error: 'Redirect not found' }, { status: 404 })
    }

    saveRedirects(filteredRedirects)

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete redirect' }, { status: 500 })
  }
}
