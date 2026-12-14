import { trackEvent } from './tracking.js'

export const openInquiry = (productName = 'General Inquiry', origin = 'manual') => {
  if (typeof window === 'undefined') return
  trackEvent('inquiry_modal_open', {
    product_name: productName,
    open_method: origin
  })
  if (origin === 'manual') trackEvent('inquiry_manual_open', { product_name: productName })
  window.dispatchEvent(
    new CustomEvent('soilcreate:open-inquiry', {
      detail: { productName }
    })
  )
}
