'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Something went wrong</h2>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
        This page failed to load. Try again, or go back later.
        {error.digest && ` Reference: ${error.digest}`}
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-cyan-700 px-4 py-2 font-medium text-white transition hover:bg-cyan-800"
      >
        Try again
      </button>
    </div>
  )
}
