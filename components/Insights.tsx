'use client'

import { SpeedInsights } from '@vercel/speed-insights/next'

// query strings can carry a comment sign-in token (?giscus=) or what someone searched for
export default function Insights() {
  return <SpeedInsights beforeSend={(event) => ({ ...event, url: event.url.split('?')[0]! })} />
}
