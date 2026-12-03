import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import config from '../docs/.vitepress/config.mjs'
import { englishToSpanishRoutes } from '../docs/.vitepress/theme/data/languageRoutes.js'
import { productPageHtml } from '../docs/.vitepress/theme/data/productPageHtml.js'
import { spanishProductPageHtml } from '../docs/.vitepress/theme/data/spanishProductPageHtml.js'

const builtHtml = (route) => readFileSync(new URL(`../docs/.vitepress/dist${route.endsWith('/') ? `${route}index` : route}.html`, import.meta.url), 'utf8')

test('all translated pages build with Spanish language and reciprocal hreflang', () => {
  for (const [english, spanish] of englishToSpanishRoutes) {
    for (const route of [english, spanish]) {
      const html = builtHtml(route)
      assert.ok(html.includes(`<html lang="${route === spanish ? 'es-ES' : 'en-US'}"`), route)
      assert.ok(html.includes(`hreflang="en" href="https://soilcreate.com${english}"`), route)
      assert.ok(html.includes(`hreflang="es" href="https://soilcreate.com${spanish}"`), route)
    }
  }
  assert.equal(config.locales.es.lang, 'es-ES')
})

test('all imported product breadcrumbs return to their language catalog', () => {
  assert.equal(Object.keys(productPageHtml).length, 9)
  for (const html of Object.values(productPageHtml)) assert.ok(html.includes('<a href="/products/">Products</a>'))
  for (const html of Object.values(spanishProductPageHtml)) assert.ok(html.includes('<a href="/es/products/">Productos</a>'))
})

test('the three inclinometer pages ship without legacy product names or class names', () => {
  for (const prefix of ['', '/es']) {
    const base = `${prefix}/products/deformation-monitoring`
    for (const product of ['sliding-inclinometer', 'in-place-inclinometer', 'flexible-inclinometer']) {
      const route = `${base}/${product}`
      const html = builtHtml(route)
      assert.match(html, /class="sc-product-detail"/, route)
      assert.doesNotMatch(html, /rasber|\bRCIS\b|\bRTI\b/i, route)
    }
    const sliding = builtHtml(`${base}/sliding-inclinometer`)
    assert.ok(sliding.includes(prefix ? 'Clase B estándar' : 'Class B Standard'))
    assert.ok(sliding.includes(prefix ? 'seleccione su carrete en la lista de dispositivos Bluetooth' : 'select your reel from the list of Bluetooth devices'))
  }
})

test('IPI copy has conditional specifications, paired storage and translated comparison labels', () => {
  for (const html of [productPageHtml['in-place-inclinometer'], spanishProductPageHtml['in-place-inclinometer']]) {
    assert.doesNotMatch(html, /1×10⁻⁸|1×10⁻⁵|instantaneous|cambios instantaneos|sub-one-year|three years or longer|each string buffers|over a year of history/)
  }
  const spanish = spanishProductPageHtml['in-place-inclinometer']
  for (const label of ['Cableado', 'Señal y direccionamiento', 'Peso de la varilla', 'Funcionamiento sin conexión']) assert.ok(spanish.includes(label))
  for (const label of ['Wiring', 'Signal &amp; addressing', 'Signal & addressing', 'Rod weight', 'Offline resilience']) assert.ok(!spanish.includes(label))
  assert.ok(spanish.includes('controlador o registrador asociado'))
  assert.ok(productPageHtml['in-place-inclinometer'].includes('test duration and calibration conditions'))
})

test('an update date never becomes an inferred publication date', () => {
  const frontmatter = { layout: 'seo-article', updated: '2026-09-08', answerFirst: 'Existing answer-first summary' }
  const schema = (data) => config.transformHead({ page: 'solutions/test.md', pageData: { frontmatter: data } })
    .filter(([tag, attrs]) => tag === 'script' && attrs.type === 'application/ld+json')
    .map(([, , json]) => JSON.parse(json)).find((item) => item['@type'] === 'Article')
  const unpublished = schema(frontmatter)
  assert.equal(unpublished.datePublished, undefined)
  assert.equal(unpublished.dateModified, '2026-09-08')
  assert.equal(unpublished.abstract, frontmatter.answerFirst)
  assert.equal(unpublished.author['@type'], 'Organization')
  assert.equal(schema({ ...frontmatter, published: '2026-08-01' }).datePublished, '2026-08-01')
})

test('built sitemap excludes both local previews and has unique URLs', () => {
  const xml = readFileSync(new URL('../docs/.vitepress/dist/sitemap.xml', import.meta.url), 'utf8')
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  assert.ok(urls.length > 0)
  assert.equal(new Set(urls).size, urls.length)
  assert.doesNotMatch(xml, /seo-generator-preview/)
})

test('the December specifications exclude the withdrawn PDF', () => {
  const guide = '/specs/soilcreate-inclinometer-specifications-and-selection-guide-20261202.pdf'
  for (const prefix of ['', '/es']) {
    const route = `${prefix}/products/deformation-monitoring`
    const localized = prefix === '/es'
    const sliding = builtHtml(`${route}/sliding-inclinometer`)
    const flexible = builtHtml(`${route}/flexible-inclinometer`)
    const ipi = builtHtml(`${route}/in-place-inclinometer`)
    for (const html of [sliding, flexible, ipi]) {
      assert.ok(!html.includes(guide))
      assert.ok(html.includes('sc-current-spec-table'))
      assert.doesNotMatch(html, /CURRENT INCLINOMETER SPECIFICATIONS/)
    }
    assert.match(sliding, /SCIS-SI-01-A[^]*SCIS-SI-01-B/)
    assert.match(sliding, localized ? /0,005 mm\/m<\/td><td>0,01 mm\/m/ : /0\.005 mm\/m<\/td><td>0\.01 mm\/m/)
    assert.match(flexible, /SCIS-FI-02-H/)
    for (const number of ['10 kHz', '1 Hz']) assert.ok(flexible.includes(number))
    assert.match(ipi, localized ? /0,01 mm\/m de serie; 0,005 mm\/m a medida/ : /0\.01 mm\/m standard; 0\.005 mm\/m custom/)
    assert.match(ipi, /120 g\/m/)
    assert.doesNotMatch(ipi, /carbon fiber \/ aluminum alloy|fibra de carbono \/ aleacion de aluminio/)
    const selector = builtHtml(`${prefix}/products/inclinometer-selector`)
    assert.ok(selector.includes('selector-geometry'))
    assert.ok(!selector.includes(guide))
    for (const html of [flexible, ipi]) assert.ok(html.includes('/specs/ipi-fi-modbus-protocol.pdf'))
  }
  assert.ok(!existsSync(new URL(`../docs/.vitepress/dist${guide}`, import.meta.url)))
})

test('the final English selection guide downloads from the catalog, selector and three product pages in both locales', () => {
  const href = '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf'
  const products = ['sliding-inclinometer', 'in-place-inclinometer', 'flexible-inclinometer']
  for (const prefix of ['', '/es']) {
    const catalog = builtHtml(`${prefix}/products/`)
    const buttonPosition = catalog.indexOf(`href="${href}"`)
    assert.ok(catalog.indexOf('href="/specs/monitoring-product-selection-manual.pdf"') < buttonPosition)
    assert.ok(buttonPosition > catalog.indexOf('sc-product-hero-actions'))
    const pages = [
      catalog,
      builtHtml(`${prefix}/products/inclinometer-selector`),
      ...products.map(slug => builtHtml(`${prefix}/products/deformation-monitoring/${slug}`))
    ]
    for (const html of pages) {
      const guideLinks = [...html.matchAll(/<a\b[^>]*>/g)].filter(([tag]) => tag.includes(`href="${href}"`))
      assert.equal(guideLinks.length, 1)
      assert.match(guideLinks[0][0], /\sdownload\b/)
      if (prefix) assert.match(html, /en inglés/i)
    }
  }
  assert.equal(readFileSync(new URL(`../docs/.vitepress/dist${href}`, import.meta.url)).subarray(0, 5).toString(), '%PDF-')
})

test('the resource center and existing product download areas offer the current brochure in both locales', () => {
  const brochure = '/specs/soilcreate-inclinometer-product-brochure.pdf'
  const guide = '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf'
  const manuals = {
    'sliding-inclinometer': '/specs/soilcreate-sliding-inclinometer-scis-si-01-a-scis-si-01-b-user-manual.pdf',
    'flexible-inclinometer': '/specs/soilcreate-flexible-inclinometer-scis-fi-02-user-manual.pdf'
  }
  const linkedIn = 'https://www.linkedin.com/company/109888328'
  const photo = '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg'
  const sitemap = readFileSync(new URL('../docs/.vitepress/dist/sitemap.xml', import.meta.url), 'utf8')
  for (const prefix of ['', '/es']) {
    const downloads = builtHtml(`${prefix}/downloads/`)
    const media = builtHtml(`${prefix}/media/`)
    for (const href of [brochure, guide, '/specs/monitoring-product-selection-manual.pdf', '/specs/ipi-fi-rs485-proprietary-protocol.pdf', '/specs/ipi-fi-modbus-protocol.pdf', ...Object.values(manuals)]) {
      const anchor = [...downloads.matchAll(/<a\b[^>]*>/g)].find(([tag]) => tag.includes(`href="${href}"`))
      assert.match(anchor?.[0] || '', /\bdownload\b/, href)
    }
    assert.ok(downloads.includes(`href="${prefix}/media/"`))
    assert.ok(media.includes(`href="${prefix}/downloads/"`))
    assert.ok(media.includes('https://www.youtube.com/channel/UC80anTRbKJSR3-jUU0fbX9g/videos'))
    assert.ok(media.includes('id="how-to-videos"'))
    assert.ok(media.includes('id="company-product-videos"'))
    assert.ok(media.includes(`href="${prefix}/downloads/#user-manuals"`))
    assert.ok(!media.includes('c9rvUU3LFIA'))
    const banner = [...media.matchAll(/<a\b[^>]*>/g)].find(([tag]) => tag.includes('class="sc-linkedin-banner"'))
    assert.ok(banner?.[0].includes(`href="${linkedIn}"`))
    for (const [slug, href] of Object.entries(manuals)) {
      const product = builtHtml(`${prefix}/products/deformation-monitoring/${slug}`)
      assert.ok(product.includes(`href="${href}"`))
      assert.ok(existsSync(new URL(`../docs/.vitepress/dist${href}`, import.meta.url)))
    }
    for (const route of [`${prefix}/downloads/`, `${prefix}/media/`]) assert.ok(sitemap.includes(`<loc>https://soilcreate.com${route}</loc>`), route)
    for (const suffix of ['/products/', '/products/inclinometer-selector',
      ...['sliding-inclinometer','flexible-inclinometer','in-place-inclinometer'].map(slug => `/products/deformation-monitoring/${slug}`)]) {
      assert.ok(builtHtml(prefix+suffix).includes(`href="${brochure}"`), prefix+suffix)
    }
    assert.ok(builtHtml(`${prefix}/products/deformation-monitoring/sliding-inclinometer`).includes(`src="${photo}"`))
  }
  assert.ok(builtHtml('/products/deformation-monitoring/gnss-monitoring-system').includes(`href="${brochure}"`))
  assert.ok(existsSync(new URL(`../docs/.vitepress/dist${brochure}`, import.meta.url)))
})
