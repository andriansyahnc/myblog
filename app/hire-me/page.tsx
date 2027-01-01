import { genPageMetadata } from 'app/seo'
import type { Metadata } from 'next'
import Link from '@/components/Link'
import TrackedLink from '@/components/TrackedLink'
import JsonLd from '@/components/seo/JsonLd'
import siteMetadata from '@/data/siteMetadata'
import { UMAMI_EVENTS } from '@/data/umamiEvents'
import { SiNodedotjs, SiGo, SiTypescript } from 'react-icons/si'

export const metadata: Metadata = genPageMetadata({
  title: 'Hire Me',
  path: '/hire-me',
  description:
    'Integration and sync reviews, and backend consulting in Node.js, TypeScript and Go.',
})

const CASES = [
  {
    where: 'Sophiie AI · 2026 to now',
    problem: 'JMS integrations',
    detail: 'I am a software developer working on integrations with job management systems (JMS).',
  },
  {
    where: 'Keller Williams · 2020 to 2026',
    problem: 'A platform for about 200,000 real estate agents',
    detail:
      'I built and maintained backend services for listings, communications and marketing: Node.js microservices behind a federated GraphQL layer.',
  },
  {
    where: 'Moladin · 2023 to 2024',
    problem: 'Dealer financing with no system yet',
    detail:
      'As engineering manager I directed 10 engineers who built the loan origination and loan management systems from scratch.',
  },
]

const POSTS = [
  {
    slug: 'mysql2-named-placeholders-colon-in-comment',
    title: 'A colon in a SQL comment that updates the wrong row',
  },
  {
    slug: 'kafkajs-producer-stuck-after-broker-restart',
    title: 'A Kafka producer that stays stuck after the broker comes back',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Backend Engineering Consulting — M Andriansyah Nurcahya (NC)',
  description:
    'Integration and sync reviews, API design, architecture and code reviews in Node.js, Go and TypeScript.',
  url: `${siteMetadata.siteUrl}/hire-me`,
  provider: {
    '@type': 'Person',
    name: siteMetadata.author,
    url: `${siteMetadata.siteUrl}/about`,
  },
  areaServed: 'Worldwide',
}

export default function HireMe() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {/* Header */}
        <div className="space-y-6 pb-10 pt-8 md:space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-500"></span>
            Limited availability · Open to the right project
          </span>

          <div className="space-y-4">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl md:text-6xl">
              Work With Me
            </h1>
            <p className="max-w-2xl text-lg leading-7 text-gray-600 dark:text-gray-400">
              My main offer is an integration and sync review. If your system exchanges data with
              other people&apos;s APIs, I go through how it writes, retries and recovers, and tell
              you what can be lost, duplicated or delayed, and what to fix first.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[SiNodedotjs, SiGo, SiTypescript].map((Icon, i) => (
                <Icon key={i} className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              ))}
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Node.js · TypeScript · Go · MongoDB · MySQL · Kafka
              </span>
            </div>
            <TrackedLink
              href={siteMetadata.booking}
              event={UMAMI_EVENTS.HIRE_ME_CTA_CLICK}
              eventData={{ source: 'booking' }}
              className="inline-flex items-center justify-center rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 dark:bg-gray-50 dark:text-gray-950 dark:hover:bg-gray-200 dark:focus:ring-offset-gray-900"
            >
              Book a call →
            </TrackedLink>
            <a
              href="/static/cv.pdf?v=2"
              className="focus-ring ml-4 inline-block rounded text-sm font-medium text-cyan-600 underline underline-offset-2 dark:text-cyan-400"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>

        <div className="py-10">
          <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100">
            Work I have done
          </h2>
          <ul className="space-y-6">
            {CASES.map((item) => (
              <li key={item.problem}>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.where}</p>
                <h3 className="mt-1 font-semibold text-gray-900 dark:text-gray-100">
                  {item.problem}
                </h3>
                <p className="mt-1 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="py-10">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
            How I investigate
          </h2>
          <ul className="space-y-2">
            {POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-cyan-600 underline underline-offset-2 hover:text-cyan-500 dark:text-cyan-400"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            I also take on API design, architecture reviews and code reviews.
          </p>
        </div>

        {/* CTA */}
        <div className="py-10">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Let&apos;s work together
              </h2>
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">
                Book a free 30-minute intro call and tell me what you&apos;re building or where
                things are stuck.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <TrackedLink
                href={siteMetadata.booking}
                event={UMAMI_EVENTS.HIRE_ME_CTA_CLICK}
                eventData={{ source: 'booking' }}
                className="inline-flex items-center justify-center rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 dark:bg-gray-50 dark:text-gray-950 dark:hover:bg-gray-200 dark:focus:ring-offset-gray-900"
              >
                Book a call →
              </TrackedLink>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                or email{' '}
                <TrackedLink
                  href={`mailto:${siteMetadata.email}`}
                  event={UMAMI_EVENTS.HIRE_ME_CTA_CLICK}
                  eventData={{ source: 'email' }}
                  className="font-medium text-cyan-600 underline underline-offset-2 hover:text-cyan-500 dark:text-cyan-400"
                >
                  {siteMetadata.email}
                </TrackedLink>
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Prefer to hire through a platform? You can also{' '}
              <TrackedLink
                href={siteMetadata.upwork}
                event={UMAMI_EVENTS.HIRE_ME_CTA_CLICK}
                eventData={{ source: 'upwork' }}
                className="font-medium text-cyan-600 underline underline-offset-2 hover:text-cyan-500 dark:text-cyan-400"
              >
                work with me on Upwork
              </TrackedLink>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
