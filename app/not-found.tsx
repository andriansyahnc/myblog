import Link from '@/components/Link'

export default function NotFound() {
  return (
    <div className="space-y-4 py-16">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
        404: this page does not exist
      </h1>
      <p className="text-gray-600 dark:text-gray-400">The link may be old or mistyped.</p>
      <p className="flex flex-wrap gap-6">
        <Link href="/blog" className="focus-ring text-cyan-700 underline dark:text-cyan-400">
          All articles
        </Link>
        <Link href="/" className="focus-ring text-cyan-700 underline dark:text-cyan-400">
          Home
        </Link>
      </p>
    </div>
  )
}
