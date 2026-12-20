declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

// A sent form: GA4 recommended event + Meta Pixel standard event. Both are no-ops until
// <Analytics> has loaded the tags (only on PRODUCTION_HOST with the IDs set).
export function trackLead(course: string) {
  window.gtag?.('event', 'generate_lead', { course })
  window.fbq?.('track', 'Lead', { content_name: course })
}
