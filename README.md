# Andreas Weigend - Personal Website

Personal website for Andreas Weigend, data scientist, author, and advisor. Built with Next.js 16, React 19, and Tailwind CSS 4.

## Features

- Responsive design with Tailwind CSS
- Server-side rendering and static generation with Next.js App Router
- Contact form via Formspree
- Admin panel for managing URL redirects
- Dynamic short URL redirects (e.g., `weigend.com/zoom`)
- Redis-backed session management, rate limiting, and security logging

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Database:** Redis (via Vercel KV / Upstash)
- **Hosting:** Vercel
- **Analytics:** Vercel Analytics
- **Forms:** Formspree

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm
- Redis instance (for admin features and redirects)

### Installation

```bash
git clone <repository-url>
cd Andreas-Website---Weigend.com
npm install
```

### Environment Variables

Create a `.env.local` file with:

```env
REDIS_URL=redis://...             # Redis connection string
ADMIN_PASSWORD=your-password      # Admin panel password
NEXT_PUBLIC_FORMSPREE_FORM_ID=... # Formspree form ID for contact page
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/
    page.tsx              # Homepage
    about/                # About page
    book/                 # Book page
    books/                # Books listing
    speaking/             # Speaking engagements
    contact/              # Contact form
    admin/                # Admin panel (redirect manager)
    [slug]/               # Dynamic redirect handler
    api/
      auth/               # Authentication endpoints
      redirects/          # Redirect CRUD endpoints
  components/
    Header.tsx            # Site header/navigation
    Footer.tsx            # Site footer
  lib/
    redis.ts              # Shared Redis client
    security.ts           # Auth, rate limiting, CSRF, logging
    redirect-storage.ts   # Redirect CRUD operations
    utils.ts              # Shared utilities
```

## Security

- CSRF protection on state-changing operations
- Redis-backed rate limiting and brute-force protection
- Timing-safe password comparison
- Content Security Policy, HSTS, and other security headers
- Input validation on all user-controlled data
- HttpOnly, Secure, SameSite=strict cookies
- Server-side token storage and validation
- TypeScript strict mode enabled
