import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import { formatDate } from 'pliny/utils/formatDate'
import ResumeReading from '@/components/ResumeReading'
import TrackedNewsletterForm from '@/components/TrackedNewsletterForm'

const MAX_DISPLAY = 3

const HEADLINE_POST = '/blog/fix-dirty-database-go'

// Posts listed by the problem a reader arrives with.
const PROBLEMS = [
  {
    slug: 'kafkajs-graceful-shutdown',
    problem: 'A deploy kills your Kafka consumer in the middle of a batch',
  },
  {
    slug: 'mysql-query-optimization-best-practices',
    problem: 'A “faster” query rewrite starts returning duplicate rows',
  },
  {
    slug: 'introduction-to-asynclocalstorage-beginner-guide',
    problem: 'You need the request ID five function calls deep',
  },
  {
    slug: 'handling-asynchronous-operations-with-javascript-map',
    problem: 'map() hands you an array of pending promises',
  },
  {
    slug: 'setting-mongodb-unit-tests-mongodb-memory-server-seamless-testing',
    problem: 'Your tests write to a real database',
  },
  {
    slug: 'gittips-for-newbies-common-mistakes-and-fixes',
    problem: 'You committed, then saw the file you forgot',
  },
]

const FEATURED_WORK = projectsData
  .filter((p) => p.category === 'work' || p.category === 'consulting')
  .slice(0, MAX_DISPLAY)

const linkClass =
  'focus-ring rounded font-medium text-cyan-400 underline underline-offset-4 hover:text-cyan-300'

const sectionClass = 'border-t border-gray-800 py-12'

interface Post {
  slug: string
  date: string
  title: string
}

export default function Home({ posts }: { posts: Post[] }) {
  const problems = PROBLEMS.flatMap(({ slug, problem }) => {
    const post = posts.find((p) => p.slug === slug)
    return post ? [{ slug, problem, title: post.title }] : []
  })

  return (
    <div className="mx-auto max-w-3xl">
      <div className="pb-12 pt-12 sm:pt-20">
        <h1 className="text-balance font-mono text-3xl font-bold leading-tight text-gray-50 sm:text-5xl sm:leading-tight">
          Dirty database version 1. Fix and force version.
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-300">
          golang-migrate prints this after a migration fails halfway.{' '}
          <Link href={HEADLINE_POST} className={linkClass}>
            Here is how to clear it safely
          </Link>
          .
        </p>
        <p className="mt-4 text-base leading-7 text-gray-400">
          I&apos;m NC, a backend engineer and tech lead with 15+ years in distributed systems. I
          write down what broke and how I fixed it. If yours is broken now,{' '}
          <Link href="/hire-me" className={linkClass}>
            work with me
          </Link>
          .
        </p>
      </div>

      <ResumeReading />

      <section className={sectionClass}>
        <h2 className="text-2xl font-bold text-gray-100">Which one is yours?</h2>
        <ul className="mt-4 divide-y divide-gray-800">
          {problems.map(({ slug, problem, title }) => (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className="focus-ring group block rounded py-4">
                <span className="block text-lg text-gray-100 group-hover:text-cyan-400">
                  {problem}
                </span>
                <span className="mt-1 block text-sm text-gray-400">{title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass}>
        <h2 className="text-2xl font-bold text-gray-100">Latest</h2>
        <ul className="mt-4 space-y-4">
          {posts.slice(0, MAX_DISPLAY).map(({ slug, date, title }) => (
            <li key={slug} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
              <time dateTime={date} className="shrink-0 text-sm tabular-nums text-gray-400 sm:w-40">
                {formatDate(date, siteMetadata.locale)}
              </time>
              <Link
                href={`/blog/${slug}`}
                className="focus-ring rounded text-gray-100 hover:text-cyan-400"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/blog" className={linkClass}>
            All articles
          </Link>
        </p>
      </section>

      <section className={sectionClass}>
        <h2 className="text-2xl font-bold text-gray-100">Where this comes from</h2>
        <ul className="mt-4 space-y-6">
          {FEATURED_WORK.map((work) => (
            <li key={work.title}>
              <h3 className="font-semibold text-gray-100">
                {work.href ? (
                  <Link href={work.href} className="focus-ring rounded hover:text-cyan-400">
                    {work.title}
                  </Link>
                ) : (
                  work.title
                )}
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                {work.role}, {work.period}
                {work.impact && `. ${work.impact}`}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/projects" className={linkClass}>
            All projects
          </Link>
        </p>
      </section>

      {siteMetadata.newsletter?.provider && (
        <section className={sectionClass}>
          <h2 className="text-2xl font-bold text-gray-100">New posts by email</h2>
          <p className="mb-5 mt-2 text-gray-400">Sent when I publish. Unsubscribe anytime.</p>
          <TrackedNewsletterForm title="" />
        </section>
      )}
    </div>
  )
}
