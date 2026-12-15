// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DNS,

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // SDK v11 removed sendDefaultPii. By default it collects user info, cookies, headers and request
  // bodies, which is what sendDefaultPii: true enabled before. Use `dataCollection` to narrow it.

  // Disable all integrations to avoid OpenTelemetry "Cannot set property logger" crash on Node.js 22
  integrations: [],
})
