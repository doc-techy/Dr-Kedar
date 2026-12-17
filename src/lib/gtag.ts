type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void
  gtag_report_conversion?: (url?: string) => boolean
}

// Safe to call anywhere on the client. Does nothing if the Google tag is not loaded.
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as GtagWindow
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, params)
  }
}

// Fires the Google Ads click-to-call conversion, then opens the tel: link.
// Falls back to navigating immediately if the tag has not loaded yet.
export function reportPhoneConversion(url?: string) {
  if (typeof window === 'undefined') return false
  const w = window as GtagWindow
  if (typeof w.gtag_report_conversion === 'function') {
    return w.gtag_report_conversion(url)
  }
  if (url) window.location.href = url
  return false
}
