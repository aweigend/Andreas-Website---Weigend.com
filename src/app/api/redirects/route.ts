import { NextRequest, NextResponse } from 'next/server'
import { verifySecureToken } from '../../../lib/security'
import { getClientIP } from '../../../lib/utils'
import { getRedirects, addRedirect, deleteRedirect, initializeDefaultRedirects } from '../../../lib/redirect-storage'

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



export async function GET(request: NextRequest) {
  try {
    if (!isAuthenticated(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    // Initialize defaults on first access if needed
    await initializeDefaultRedirects()
    
    const redirects = await getRedirects()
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

    const newRedirect = await addRedirect(cleanPath, url)
    return NextResponse.json({ redirect: newRedirect })
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create redirect'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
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

    const success = await deleteRedirect(id)
    
    if (!success) {
      return NextResponse.json({ error: 'Redirect not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete redirect' }, { status: 500 })
  }
}
