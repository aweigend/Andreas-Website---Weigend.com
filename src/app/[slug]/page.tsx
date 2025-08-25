import { notFound } from 'next/navigation'
import { redirect } from 'next/navigation'
import { getRedirects } from '../../lib/redirect-storage'

export default async function DynamicRedirectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  console.log(`[REDIRECT DEBUG] Slug: ${slug}`)
  
  try {
    const redirects = await getRedirects()
    console.log(`[REDIRECT DEBUG] Found ${redirects.length} redirects:`, redirects.map(r => r.path))
    
    const matchingRedirect = redirects.find(r => r.path === slug)
    console.log(`[REDIRECT DEBUG] Matching redirect for "${slug}":`, matchingRedirect)
    
    if (matchingRedirect) {
      console.log(`[REDIRECT DEBUG] Redirecting to: ${matchingRedirect.url}`)
      redirect(matchingRedirect.url)
    } else {
      console.log(`[REDIRECT DEBUG] No redirect found for "${slug}", returning 404`)
    }
  } catch (error) {
    console.error('[REDIRECT DEBUG] Error loading redirects:', error)
    // Don't let Redis errors prevent 404 - continue to notFound()
  }
  
  // If no redirect found, show 404
  console.log(`[REDIRECT DEBUG] Executing notFound() for "${slug}"`)
  notFound()
}
