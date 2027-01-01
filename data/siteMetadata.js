/** @type {import("pliny/config").PlinyConfig } */
const umamiWebsiteId = process.env.NEXT_UMAMI_ID
const umamiScriptSrc = process.env.NEXT_UMAMI_SRC

const siteMetadata = {
  title: 'M Andriansyah Nurcahya (NC)',
  author: 'M Andriansyah Nurcahya (NC)',
  headerTitle: 'Andriansyah Nurcahya',
  description:
    'M Andriansyah Nurcahya (NC) — backend engineer and tech lead writing about distributed systems, Node.js, Go, Kafka, databases, and engineering leadership. Real-world war stories and practical fixes.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://nc-andriansyah.me',
  siteRepo: 'https://github.com/andriansyahnc/myblog',
  siteLogo: '/static/images/mark.png',
  // Dynamically generated (app/api/og/route.tsx) — the static file this
  // used to point at (twitter-card.png) didn't exist in public/.
  socialBanner: '/api/og',
  // mastodon: 'https://mastodon.social/@mastodonuser',
  email: '4andriansyah@gmail.com',
  // Primary consulting booking link, surfaced on /hire-me and /links.
  booking: 'https://calendly.com/andriansyahnc/30min',
  upwork: 'https://www.upwork.com/freelancers/~019f0231bf928ca773',
  github: 'https://github.com/andriansyahnc',
  twitter: 'https://twitter.com/andriansyahnc',
  facebook: 'https://facebook.com/andriansyahnc',
  // youtube: 'https://youtube.com',
  linkedin: 'https://www.linkedin.com/in/andriansyahnc/',
  // threads: 'https://www.threads.net',
  instagram: 'https://www.instagram.com/andriansyahnc',
  drupal: 'https://www.drupal.org/u/andriansyah',
  locale: 'en-US',
  analytics: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // supports Plausible, Simple Analytics, Umami, Posthog or Google Analytics.
    ...(umamiWebsiteId
      ? {
          umamiAnalytics: {
            // We use an env variable for this site to avoid other users cloning our analytics ID
            umamiWebsiteId, // e.g. 123e4567-e89b-12d3-a456-426614174000
            // Set NEXT_UMAMI_SRC when using US/self-hosted Umami script URL
            ...(umamiScriptSrc ? { src: umamiScriptSrc } : {}),
          },
        }
      : {}),
    // plausibleAnalytics: {
    //   plausibleDataDomain: '', // e.g. tailwind-nextjs-starter-blog.vercel.app
    // },
    // simpleAnalytics: {},
    // posthogAnalytics: {
    //   posthogProjectApiKey: '', // e.g. 123e4567-e89b-12d3-a456-426614174000
    // },
    // googleAnalytics: {
    //   googleAnalyticsId: '', // e.g. G-XXXXXXX
    // },
  },
  newsletter: {
    // supports mailchimp, buttondown, convertkit, klaviyo, revue, emailoctopus
    // Please add your .env file and modify it according to your selection
    provider: 'buttondown',
  },
  comments: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // Select a provider and use the environment variables associated to it
    // https://vercel.com/docs/environment-variables
    provider: 'giscus', // supported providers: giscus, utterances, disqus
    giscusConfig: {
      // Visit the link below, and follow the steps in the 'configuration' section
      // https://giscus.app/
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: 'pathname', // supported options: pathname, url, title
      reactions: '1', // Emoji reactions: 1 = enable / 0 = disable
      // Send discussion metadata periodically to the parent window: 1 = enable / 0 = disable
      metadata: '0',
      // theme example: light, dark, dark_dimmed, dark_high_contrast
      // transparent_dark, preferred_color_scheme, custom
      theme: 'light',
      // theme when dark mode
      darkTheme: 'transparent_dark',
      // If the theme option above is set to 'custom`
      // please provide a link below to your custom theme css file.
      // example: https://giscus.app/themes/custom_example.css
      themeURL: '',
      // This corresponds to the `data-lang="en"` in giscus's configurations
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar', // kbar or algolia
    kbarConfig: {
      searchDocumentsPath: 'search.json', // path to load documents to search
    },
    // provider: 'algolia',
    // algoliaConfig: {
    //   // The application ID provided by Algolia
    //   appId: 'R2IYF7ETH7',
    //   // Public API key: it is safe to commit it
    //   apiKey: '599cec31baffa4868cae4e79f180729b',
    //   indexName: 'docsearch',
    // },
  },
  features: {
    timezoneCompare: {
      maxCities: 6,
    },
  },
}

module.exports = siteMetadata
