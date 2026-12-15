// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DNS,

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // SDK v11 removed sendDefaultPii. By default it collects user info, cookies, headers and request
  // bodies, which is what sendDefaultPii: true enabled before. Use `dataCollection` to narrow it.
})

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
