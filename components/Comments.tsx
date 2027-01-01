'use client'

import { Comments as CommentsComponent } from 'pliny/comments'
import type { CommentsConfig } from 'pliny/comments'
import { useEffect, useState } from 'react'
import siteMetadata from '@/data/siteMetadata'

export default function Comments({ slug }: { slug: string }) {
  const [loadComments, setLoadComments] = useState(false)
  // Back from GitHub sign-in the URL holds ?giscus=<token>. Only the giscus
  // component removes it, so load it without waiting for a click.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('giscus')) setLoadComments(true)
  }, [])
  const commentsConfig = siteMetadata.comments as CommentsConfig | undefined

  if (!commentsConfig?.provider) {
    return null
  }
  return (
    <>
      {loadComments ? (
        <CommentsComponent commentsConfig={commentsConfig} slug={slug} />
      ) : (
        <button
          onClick={() => setLoadComments(true)}
          className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-medium text-cyan-600 transition-colors hover:bg-cyan-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 dark:border-cyan-400 dark:text-cyan-400 dark:hover:bg-cyan-900/20 dark:focus:ring-offset-gray-900"
        >
          Load Comments
        </button>
      )}
    </>
  )
}
