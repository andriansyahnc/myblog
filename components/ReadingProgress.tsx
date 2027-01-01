'use client'

import { useScrollProgress } from '@/hooks/useScrollProgress'

export default function ReadingProgress() {
  const progress = useScrollProgress()

  return (
    <div
      className="fixed left-0 top-0 h-1 bg-gray-950 transition-all duration-200 ease-out dark:bg-gray-50"
      style={{ width: `${progress}%` }}
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    />
  )
}
