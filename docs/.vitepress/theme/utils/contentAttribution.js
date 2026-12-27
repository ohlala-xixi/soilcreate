import { trackEvent } from './tracking.js'

// Stable, finite event IDs are shared with the CMS GA4 report. Never derive an
// event name from arbitrary links, query parameters, or enquiry form values.
const products = new Map([
  ['/products/deformation-monitoring/sliding-inclinometer', 'product_sliding'],
  ['/products/deformation-monitoring/in-place-inclinometer', 'product_ipi'],
  ['/products/deformation-monitoring/flexible-inclinometer', 'product_flexible'],
  ['/products/deformation-monitoring/gnss-monitoring-system', 'product_gnss'],
  ['/products/settlement-tilt-monitoring/hydrostatic-level-gauge', 'product_hydrostatic'],
  ['/products/settlement-tilt-monitoring/tiltmeter-series', 'product_tiltmeter'],
  ['/products/settlement-tilt-monitoring/wireless-tilt-vibration', 'product_wireless_tilt'],
  ['/products/stress-environment-monitoring/vibrating-wire-sensors', 'product_vibrating_wire'],
  ['/products/data-acquisition/data-acquisition-monitoring-cloud', 'product_cloud']
])
const videos = new Map([
  ['rdYCyIqKbcc', 'video_smartwinch'],
  ['-ypcJ9JsWag', 'video_ipi'],
  ['Sx-G2AxnhAs', 'video_sliding'],
  ['ivXj3ZMVCQA', 'video_flexible'],
  ['9vxMiAKMZOc', 'video_sliding_app'],
  ['41aI6sIlqJ4', 'video_sliding_platform']
])
const documents = new Map([
  ['/specs/soilcreate-inclinometer-product-brochure.pdf', 'pdf_brochure'],
  ['/specs/soilcreate-inclinometer-specifications-selection-guide.pdf', 'pdf_selection'],
  ['/specs/monitoring-product-selection-manual.pdf', 'pdf_catalog'],
  ['/specs/soilcreate-inclinometer-rs485-proprietary-protocol.pdf', 'pdf_rs485'],
  ['/specs/soilcreate-inclinometer-modbus-rtu-protocol.pdf', 'pdf_modbus'],
  ['/specs/soilcreate-sliding-inclinometer-scis-si-01-a-scis-si-01-b-user-manual.pdf', 'pdf_sliding_manual'],
  ['/specs/soilcreate-flexible-inclinometer-scis-fi-02-user-manual.pdf', 'pdf_flexible_manual']
])
const ids = [...products.values(), ...videos.values(), ...documents.values()]
const lifetime = 30 * 60 * 1000
const prefix = 'soilcreate:touch:'
const memory = new Map()

// One timestamp per item, shared with new tabs opened by the resource center.
// A blocked storage API degrades to in-page memory without blocking the form.
function timestamp(id) {
  try {
    return Number(window.localStorage.getItem(prefix + id)) || memory.get(id)
  } catch {
    return memory.get(id)
  }
}
function save(id, time) {
  try {
    if (time) window.localStorage.setItem(prefix + id, String(time))
    else window.localStorage.removeItem(prefix + id)
    memory.delete(id)
  } catch {
    if (time) memory.set(id, time)
    else memory.delete(id)
  }
}
function touch(id) {
  if (!id || window.scLocalPreview) return
  save(id, Date.now())
  trackEvent('sc_touch_' + id)
}
function productId(path) {
  return products.get(path.split(/[?#]/)[0].replace(/^\/es\//, '/').replace(/(?:\.html|\/)$/, ''))
}
export function trackProductPage(path) {
  touch(productId(path))
}
export function trackResourceClick(event) {
  if (event.type === 'auxclick' && event.button !== 1) return
  const link = event.target.closest?.('a[href], [data-product-path]')
  if (!link) return
  if (link.dataset.productPath) return trackProductPage(link.dataset.productPath)
  let url
  try { url = new URL(link.href, window.location.href) } catch { return }
  if (url.origin === window.location.origin) touch(documents.get(url.pathname))
  else if (url.hostname === 'youtu.be') touch(videos.get(url.pathname.slice(1)))
  else if (['www.youtube.com', 'youtube.com'].includes(url.hostname) && url.pathname === '/watch') {
    touch(videos.get(url.searchParams.get('v')))
  }
}

export function recentContent() {
  const now = Date.now()
  const snapshot = new Map()
  if (window.scLocalPreview) return snapshot
  for (const id of ids) {
    const time = timestamp(id)
    if (!time) continue
    if (time <= now && now - time < lifetime) snapshot.set(id, time)
    else save(id, null)
  }
  return snapshot
}

// Only consume the pre-submit snapshot on acceptance. Keep newer interactions
// made while the request was in flight, including those in other tabs.
export function trackContentAssists(snapshot) {
  if (!snapshot.size) return
  trackEvent('sc_matched_lead')
  for (const [id, time] of snapshot) {
    trackEvent('sc_assist_' + id)
    if (timestamp(id) === time) save(id, null)
  }
}
