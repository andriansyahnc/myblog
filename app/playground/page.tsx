import { genPageMetadata } from 'app/seo'
import Link from '@/components/Link'
import type { Metadata } from 'next'

export const metadata: Metadata = genPageMetadata({
  title: 'Playground',
  path: '/playground',
  description: 'JSON beautifier, timezone comparison and an HTTP request tester',
})

const liveProjects = [
  {
    title: 'JSON Beautifier',
    description: 'Format, validate, and beautify JSON data with syntax highlighting',
    href: '/playground/json-beautifier',
    tags: ['JSON', 'Formatter', 'Developer Tools'],
  },
  {
    title: 'Timezone Compare',
    description: 'Compare current time across different cities and timezones in real-time',
    href: '/playground/timezone-compare',
    tags: ['Time', 'Timezone', 'Utility'],
  },
  {
    title: 'API Tester',
    description: 'Test HTTP requests and explore APIs - A lightweight Postman alternative',
    href: '/playground/api-tester',
    tags: ['API', 'HTTP', 'Developer Tools'],
  },
]

const devOnlyProjects = [
  {
    title: 'Analytics Event Tester',
    description: 'Validate Umami events and payload warnings during development',
    href: '/playground/analytics-dev',
    tags: ['Analytics', 'Umami', 'Dev Only'],
  },
]

export default function LiveProjects() {
  const projects =
    process.env.NODE_ENV === 'production' ? liveProjects : [...liveProjects, ...devOnlyProjects]

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
          Playground
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Small tools for JSON, timezones and HTTP requests.
        </p>
      </div>

      <div className="container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="group rounded-lg border border-gray-200 bg-white p-6 transition-colors hover:border-cyan-500 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-cyan-400"
            >
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-100">
                    {project.title}
                  </h3>
                  <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-gray-200 px-2 py-0.5 text-xs text-gray-600 dark:border-gray-700 dark:text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
