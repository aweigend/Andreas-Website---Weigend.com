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
      return
    }
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'digest' in error) {
      const digest = (error as { digest: string }).digest
      if (digest.startsWith('NEXT_REDIRECT')) {
        throw error
      }
    }
    // Don't let Redis errors prevent 404
  }

  notFound()
}
