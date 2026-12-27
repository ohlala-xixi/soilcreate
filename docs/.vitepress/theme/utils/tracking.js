// Analytics is best-effort: vendor failures must not interrupt inquiry UI or
// turn an accepted form submission into a visible submission error.
const attemptTracking = (send) => {
  try {
    const result = send()
    if (result && typeof result.catch === 'function') result.catch(() => {})
  } catch {
    // No retry/fallback after a vendor error: it may already have queued the event.
  }
}

export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window === 'undefined' || window.scLocalPreview) return

  attemptTracking(() => {
    if (typeof window.gtag === 'function') {
      return window.gtag('event', eventName, eventParams)
    }
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: eventName,
      ...eventParams
    })
  })

  attemptTracking(() => {
    if (typeof window.umami?.track === 'function') {
      return window.umami.track(eventName, eventParams)
    }
  })
}
