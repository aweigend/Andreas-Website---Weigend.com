import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Add security headers for admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet, noimageindex')
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
    response.headers.set('Pragma', 'no-cache')
    response.headers.set('Expires', '0')
    response.headers.set('Referrer-Policy', 'no-referrer')
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('X-XSS-Protection', '1; mode=block')
  }

  // Block common crawling attempts for admin paths
  const userAgent = request.headers.get('user-agent')?.toLowerCase() || ''
  const suspiciousBots = [
    'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider',
    'yandexbot', 'facebookexternalhit', 'twitterbot', 'linkedinbot',
    'whatsapp', 'telegram', 'crawler', 'spider', 'bot'
  ]

  if (request.nextUrl.pathname.startsWith('/admin') && 
      suspiciousBots.some(bot => userAgent.includes(bot))) {
    // Return 404 for bots trying to access admin
    return new NextResponse('Not Found', { status: 404 })
  }

  // Additional protection: Block requests with suspicious referrers
  const referer = request.headers.get('referer')
  if (request.nextUrl.pathname.startsWith('/admin') && referer) {
    const refererHost = new URL(referer).hostname
    const currentHost = request.nextUrl.hostname
    
    // Only allow same-origin requests to admin
    if (refererHost !== currentHost) {
      return new NextResponse('Forbidden', { status: 403 })
    }
  }

  return response
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/auth/:path*',
    '/api/redirects/:path*'
  ]
}
