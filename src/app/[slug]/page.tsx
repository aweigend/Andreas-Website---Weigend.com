import { notFound } from 'next/navigation'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import { redirect } from 'next/navigation'

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

function getRedirects(): Redirect[] {
  try {
    const redirectsPath = join(process.cwd(), 'data', 'redirects.json')
    if (existsSync(redirectsPath)) {
      const data = readFileSync(redirectsPath, 'utf8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error reading redirects:', error)
  }
  return []
}

export default async function DynamicRedirectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const redirects = getRedirects()
  const matchingRedirect = redirects.find(r => r.path === slug)
  
  if (matchingRedirect) {
    redirect(matchingRedirect.url)
  }
  
  // If no redirect found, show 404
  notFound()
}
