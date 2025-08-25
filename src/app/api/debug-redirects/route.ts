import { NextResponse } from 'next/server'
import { getRedirects } from '../../../lib/redirect-storage'

export async function GET() {
  try {
    const redirects = await getRedirects()
    
    return NextResponse.json({
      success: true,
      redirectsCount: redirects.length,
      redirects: redirects,
      zoomRedirectExists: redirects.some(r => r.path === 'zoom'),
      allPaths: redirects.map(r => r.path)
    })
    
  } catch (error: any) {
    return NextResponse.json({
      error: 'Failed to get redirects',
      details: error.message
    }, { status: 500 })
  }
}
