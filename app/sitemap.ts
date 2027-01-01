import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
    }))

  const routes = [
    '',
    'blog',
    'projects',
    'tags',
    'about',
    'experience',
    'hire-me',
    'links',
    'playground',
    'cheatsheet',
    'uses',
  ].map((route) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  const playgroundRoutes = ['json-beautifier', 'timezone-compare', 'api-tester'].map((tool) => ({
    url: `${siteUrl}/playground/${tool}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...playgroundRoutes, ...blogRoutes]
}
