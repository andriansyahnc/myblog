import 'css/prism.css'

import { components } from '@/components/MDXComponents'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { sortPosts, coreContent, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allAuthors } from 'contentlayer/generated'
import type { Authors, Blog } from 'contentlayer/generated'
import PostSimple from '@/layouts/PostSimple'
import PostLayout from '@/layouts/PostLayout'
import PostBanner from '@/layouts/PostBanner'
import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { notFound } from 'next/navigation'

// remark-math's inline ($...$) and block ($$...$$) delimiters. Checked
// against the raw MDX with fenced/inline code stripped first, since code
// containing a couple of dollar signs (PHP variables, JS template
// literals) isn't math and shouldn't pull in KaTeX's CSS.
const MATH_RE = /\$\$[\s\S]+?\$\$|(?<!\$)\$(?!\$)(?:[^$\n\\]|\\.)+?(?<!\$)\$(?!\$)/

function usesMath(raw: string): boolean {
  const withoutCode = raw.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '')
  return MATH_RE.test(withoutCode)
}

const defaultLayout = 'PostLayout'
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
} as const

type LayoutKey = keyof typeof layouts

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata | undefined> {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const post = allCoreContent(allBlogs).find((p) => p.slug === slug)
  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  if (!post) {
    return
  }

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails.map((author) => author.name)
  // Posts can set a custom `images` frontmatter field; otherwise generate a
  // branded per-post card instead of falling back to a static image.
  let imageList = [`${siteMetadata.siteUrl}/api/og?title=${encodeURIComponent(post.title)}`]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const ogImages = imageList.map((img) => {
    return {
      url: img.includes('http') ? img : siteMetadata.siteUrl + img,
    }
  })

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: post.canonicalUrl || `${siteMetadata.siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: `${siteMetadata.siteUrl}/blog/${post.slug}`,
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: imageList,
    },
  }
}

export const generateStaticParams = async () => {
  const paths = allCoreContent(allBlogs).map((p) => ({ slug: p.slug.split('/') }))

  return paths
}

export default async function Page(props: { params: Promise<{ slug: string[] }> }) {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  // Filter out drafts in production
  const sortedCoreContents = allCoreContent(sortPosts(allBlogs))
  const postIndex = sortedCoreContents.findIndex((p) => p.slug === slug)
  if (postIndex === -1) {
    return notFound()
  }

  const prev = sortedCoreContents[postIndex + 1]
  const next = sortedCoreContents[postIndex - 1]
  const post = allBlogs.find((p) => p.slug === slug) as Blog
  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  const mainContent = coreContent(post)

  const layoutKey = (post.layout || defaultLayout) as LayoutKey
  const Layout = layouts[layoutKey]

  return (
    <>
      {usesMath(post.body.raw) && (
        // A manual <link>, not `import 'katex/dist/katex.css'`, is deliberate:
        // Turbopack coalesces CSS `import`s into a shared chunk loaded on
        // every page regardless of a next/dynamic() boundary, which would
        // defeat the point (0/20 current posts use math). A <link> only
        // costs a request on pages that actually render it.
        // eslint-disable-next-line @next/next/no-css-tags
        <link rel="stylesheet" href="/static/katex/katex.min.css" />
      )}
      <Layout
        content={mainContent}
        authorDetails={authorDetails}
        next={next}
        prev={prev}
        posts={sortedCoreContents}
      >
        <MDXLayoutRenderer code={post.body.code} components={components} toc={post.toc} />
      </Layout>
    </>
  )
}
