import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'API request demo',
  path: '/playground/api-tester',
  description:
    'Send sample HTTP requests to JSONPlaceholder from your browser and inspect the response.',
})

export default function ApiRequestDemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
