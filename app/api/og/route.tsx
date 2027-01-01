import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import { allBlogs } from 'contentlayer/generated'

// Generates a branded 1200x630 social-share card per post (title in the
// query string) or a generic default when no title is given. Fixes a real
// bug found while building this: siteMetadata.socialBanner pointed at
// public/static/images/twitter-card.png, which doesn't exist — every
// page's fallback OG/Twitter image was already broken (404).
// Only published post titles are rendered, so nobody can put their own text on the owner's card.
const POSTS = new Map(allBlogs.filter((p) => p.draft !== true).map((p) => [p.title, p]))

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const requested = searchParams.get('title')
  const post = requested ? POSTS.get(requested) : undefined
  const title = post?.title || 'Andriansyah Nurcahya'
  const byline = post
    ? 'nc-andriansyah.me'
    : 'Backend engineer. What broke and how I fixed it. nc-andriansyah.me'
  const column = { display: 'flex', flexDirection: 'column' as const, width: '100%' }

  return new ImageResponse(
    post?.claim ? (
      <div style={{ ...column, height: '100%', color: '#0b1a10' }}>
        <div
          style={{
            ...column,
            flex: 1,
            justifyContent: 'center',
            padding: '0 72px',
            background: '#35d46a',
          }}
        >
          <div style={{ display: 'flex', fontSize: 32 }}>{`${post.said}:`}</div>
          <div style={{ display: 'flex', fontSize: post.claim.length > 12 ? 96 : 160 }}>
            {post.claim}
          </div>
        </div>
        <div style={{ ...column, padding: '40px 72px', background: '#0b1a10', color: '#ffffff' }}>
          <div style={{ display: 'flex', fontSize: 40 }}>{post.truth}</div>
          <div style={{ display: 'flex', fontSize: 24, marginTop: 16, color: '#35d46a' }}>
            {byline}
          </div>
        </div>
      </div>
    ) : (
      <div
        style={{
          ...column,
          height: '100%',
          justifyContent: 'space-between',
          padding: 72,
          background: '#fbfdfb',
          color: '#0b1a10',
        }}
      >
        <div style={{ display: 'flex', width: 96, height: 16, background: '#0b1a10' }} />
        <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.15, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 28 }}>{byline}</div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
