import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Timezone Compare',
  path: '/playground/timezone-compare',
  description:
    'Pick a date and time in one city and see the same moment in others, with daylight saving applied.',
})

export default function TimezoneCompareLayout({ children }: { children: React.ReactNode }) {
  return children
}
