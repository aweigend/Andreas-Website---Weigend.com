import { notFound } from 'next/navigation'
import { redirect } from 'next/navigation'
import { getRedirects } from '../../lib/redirect-storage'

export default async function DynamicRedirectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  try {
    const redirects = await getRedirects()
    const matchingRedirect = redirects.find(r => r.path === slug)
    
    if (matchingRedirect) {
      redirect(matchingRedirect.url)
    }
  } catch (error) {
    console.error('Error loading redirects:', error)
  }
  
  // If no redirect found, show 404
  notFound()
}
