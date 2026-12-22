/**
 * Lazy-loads Sentry only when VITE_SENTRY_DSN is configured in `.env`.
 * Keeps the initial production bundle free of monitoring overhead when unused.
 */
export function initSentry(): void {
  const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined
  if (!dsn) return

  void import('@sentry/react').then((Sentry) => {
    Sentry.init({
      dsn,
      environment: import.meta.env.MODE,
      integrations: [Sentry.browserTracingIntegration()],
      tracesSampleRate: import.meta.env.PROD ? 0.2 : 0,
    })
  })
}
