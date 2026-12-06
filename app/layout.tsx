import './global.css'
import type { Metadata } from 'next'
import { Ubuntu_Sans, Ubuntu_Sans_Mono } from 'next/font/google'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { GlobalFloatingNotes } from './components/music'
import { baseUrl } from './sitemap'

const sans = Ubuntu_Sans({
  subsets: ['latin'],
  variable: '--font-ubuntu-sans',
  display: 'swap',
})

const mono = Ubuntu_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-ubuntu-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Gia Bao Bui — Associate Software Engineer at Canonical',
    template: '%s | Gia Bao Bui',
  },
  description:
    'Associate Software Engineer at Canonical. 2+ years building production-grade, API-driven systems in TypeScript, Python and Go, from event-driven microservices on AWS to live laboratory software.',
  openGraph: {
    title: 'Gia Bao Bui — Associate Software Engineer at Canonical',
    description:
      'Associate Software Engineer at Canonical, working on the Snap Store. Previously SONIQ Digital and CSIRO.',
    url: baseUrl,
    siteName: 'Gia Bao Bui',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og?title=Gia%20Bao%20Bui', width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cx(
        'text-ink bg-paper',
        sans.variable,
        mono.variable
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased max-w-2xl mx-4 mt-8 lg:mx-auto relative">
        <GlobalFloatingNotes />
        <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0 relative z-10">
          <Navbar />
          {children}
          <Footer />
          <Analytics />
          <SpeedInsights />
        </main>
      </body>
    </html>
  )
}
