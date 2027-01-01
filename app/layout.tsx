import 'css/tailwind.css'

import { Anton } from 'next/font/google'
import type { AnalyticsConfig } from 'pliny/analytics'
import SearchGate from '@/components/SearchGate'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'
import { Metadata } from 'next'
import Insights from '@/components/Insights'
import { WebSiteSchema } from '@/components/seo/JsonLd'
import Script from 'next/script'

// The only webfont: the huge claims. Everything else is the reader's own fonts.
const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-anton',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    // Short suffix so post titles don't truncate in search results.
    template: `%s | ${siteMetadata.headerTitle}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [{ url: siteMetadata.socialBanner, width: 1200, height: 630, alt: siteMetadata.title }],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    // No site-wide canonical here — it would be inherited by every child route
    // and tell search engines that all pages are duplicates of the homepage.
    // Each page sets its own canonical (see generateMetadata / genPageMetadata).
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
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
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const analyticsConfig = siteMetadata.analytics as AnalyticsConfig
  const umamiWebsiteId = analyticsConfig?.umamiAnalytics?.umamiWebsiteId
  const umamiSrc =
    (analyticsConfig?.umamiAnalytics as { src?: string } | undefined)?.src ??
    'https://analytics.umami.is/script.js'
  const enableUmamiInDev = process.env.NEXT_PUBLIC_ENABLE_UMAMI_DEV === 'true'

  return (
    <html
      lang={siteMetadata.language}
      className={`${anton.variable} scroll-smooth [scrollbar-gutter:stable]`}
      suppressHydrationWarning
    >
      <link rel="apple-touch-icon" sizes="76x76" href="/static/favicons/apple-touch-icon.png?v=2" />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/static/favicons/favicon-32x32.png?v=2"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/static/favicons/favicon-16x16.png?v=2"
      />
      <link rel="manifest" href="/static/favicons/site.webmanifest" />
      <link rel="mask-icon" href="/static/favicons/safari-pinned-tab.svg" color="#0b1a10" />
      <meta name="msapplication-TileColor" content="#35d46a" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#35d46a" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0e1411" />
      <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
      <body className="overflow-x-clip bg-[#fbfdfb] text-gray-950 antialiased dark:bg-dark-bg dark:text-gray-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <WebSiteSchema siteUrl={siteMetadata.siteUrl} name={siteMetadata.title} />
        {process.env.NODE_ENV !== 'production' && enableUmamiInDev && umamiWebsiteId && (
          <Script
            id="umami-dev"
            data-website-id={umamiWebsiteId}
            data-exclude-search="true"
            src="https://analytics.umami.is/script.js"
            strategy="afterInteractive"
          />
        )}
        <Insights />
        <ThemeProviders>
          {/* our own tag, not pliny's <Analytics>: it cannot leave query strings out */}
          {process.env.NODE_ENV === 'production' && umamiWebsiteId && (
            <Script
              data-website-id={umamiWebsiteId}
              data-exclude-search="true"
              src={umamiSrc}
              strategy="afterInteractive"
            />
          )}
          <div className="flex min-h-screen flex-col justify-between font-sans">
            <SearchGate>
              <Header />
              <main id="main-content" className="mb-auto">
                <SectionContainer>{children}</SectionContainer>
              </main>
            </SearchGate>
            <SectionContainer>
              <Footer />
            </SectionContainer>
          </div>
        </ThemeProviders>
      </body>
    </html>
  )
}
