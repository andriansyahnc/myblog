import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import { formatDate } from 'pliny/utils/formatDate'
import ResumeReading from '@/components/ResumeReading'
import TrackedNewsletterForm from '@/components/TrackedNewsletterForm'

const MAX_DISPLAY = 3

// Posts listed by the problem a reader arrives with.
const PROBLEMS = [
  {
    slug: 'fix-dirty-database-go',
    problem: '“Dirty database version 1. Fix and force version.”',
  },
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
  'focus-ring rounded font-medium text-cyan-600 dark:text-cyan-400 underline underline-offset-4 hover:text-cyan-800 dark:hover:text-cyan-300'

const sectionClass = 'border-t border-gray-200 dark:border-gray-800 py-12'

interface Post {
  slug: string
  date: string
  title: string
  said?: string
  claim?: string
  truth?: string
}

export default function Home({ posts }: { posts: Post[] }) {
  const problems = PROBLEMS.flatMap(({ slug, problem }) => {
    const post = posts.find((p) => p.slug === slug)
    return post ? [{ slug, problem, title: post.title }] : []
  })

  const claims = posts.filter((p) => p.claim).slice(0, 2)

  return (
    <div>
      <div className="bleed bg-cyan-400 px-4 pt-6 text-gray-950 dark:bg-dark-bg dark:text-gray-50 sm:px-[5vw]">
        <h1 className="max-w-[34ch] text-xl font-extrabold leading-snug sm:text-2xl">
          Backend engineer. I write down what broke and how I fixed it.
        </h1>
        <Link href="/hire-me" className="focus-ring mt-1 inline-block py-2 font-semibold underline">
          Work with me
        </Link>
      </div>
      {claims.map(({ slug, title, said, claim, truth }) => (
        <Link key={slug} href={`/blog/${slug}`} className="focus-ring bleed group block">
          <div className="bg-cyan-400 px-4 pb-6 pt-8 text-gray-950 sm:px-[5vw] sm:pt-12">
            {said && <p className="text-lg font-semibold">{said}:</p>}
            <p className="claim text-[clamp(5rem,22vw,20rem)]">{claim}</p>
          </div>
          <div className="bg-gray-950 px-4 pb-8 pt-6 sm:px-[5vw]">
            <p className="max-w-[26ch] text-2xl font-extrabold leading-tight text-white group-hover:underline sm:text-4xl">
              {truth}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#35d46a] underline">{title}</p>
          </div>
        </Link>
      ))}

      <div className="mx-auto max-w-3xl">
        <div className="pt-8" />

        <ResumeReading />

        <section className={sectionClass}>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Which one is yours?
          </h2>
          <ul className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
            {problems.map(({ slug, problem, title }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`} className="focus-ring group block rounded py-4">
                  <span className="block text-lg text-gray-900 group-hover:text-cyan-600 dark:text-gray-100 dark:group-hover:text-cyan-400">
                    {problem}
                  </span>
                  <span className="mt-1 block text-sm text-gray-600 dark:text-gray-400">
                    {title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={sectionClass}>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Latest</h2>
          <ul className="mt-4 space-y-4">
            {posts.slice(0, MAX_DISPLAY).map(({ slug, date, title }) => (
              <li key={slug} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                <time
                  dateTime={date}
                  className="shrink-0 text-sm tabular-nums text-gray-600 dark:text-gray-400 sm:w-40"
                >
                  {formatDate(date, siteMetadata.locale)}
                </time>
                <Link
                  href={`/blog/${slug}`}
                  className="focus-ring rounded text-gray-900 hover:text-cyan-600 dark:text-gray-100 dark:hover:text-cyan-400"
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Where this comes from
          </h2>
          <ul className="mt-4 space-y-6">
            {FEATURED_WORK.map((work) => (
              <li key={work.title}>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {work.href ? (
                    <Link
                      href={work.href}
                      className="focus-ring rounded hover:text-cyan-600 dark:hover:text-cyan-400"
                    >
                      {work.title}
                    </Link>
                  ) : (
                    work.title
                  )}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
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
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              New posts by email
            </h2>
            <p className="mb-5 mt-2 text-gray-600 dark:text-gray-400">
              Sent when I publish. Unsubscribe anytime.
            </p>
            <TrackedNewsletterForm title="" />
          </section>
        )}
      </div>
    </div>
  )
}
