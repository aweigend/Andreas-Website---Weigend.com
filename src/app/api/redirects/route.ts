import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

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

export async function GET() {
  try {
    const redirects = getRedirects()
    return NextResponse.json({ redirects })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get redirects' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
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
