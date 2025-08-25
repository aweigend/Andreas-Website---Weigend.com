import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Access',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'none',
      'max-snippet': -1,
    },
  },
  other: {
    'referrer': 'no-referrer',
    'cache-control': 'no-cache, no-store, must-revalidate',
    'pragma': 'no-cache',
    'expires': '0',
  },
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased text-gray-800 bg-gray-50">
        {/* No Header/Footer - Admin is completely separate */}
        <main>
          {children}
        </main>
        {/* No analytics on admin pages for privacy */}
      </body>
    </html>
  )
}
