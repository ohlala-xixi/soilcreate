import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import config from '../docs/.vitepress/config.mjs'
import { englishToSpanishRoutes, englishToSpanishRouteMap } from '../docs/.vitepress/theme/data/languageRoutes.js'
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
  }
  assert.ok(!existsSync(new URL(`../docs/.vitepress/dist${guide}`, import.meta.url)))
})

test('the final English selection guide downloads from the download center and selector', () => {
  const href = '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf'
  for (const prefix of ['', '/es']) {
    const pages = [
      builtHtml(`${prefix}/downloads/`),
      builtHtml(`${prefix}/products/inclinometer-selector`)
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

test('resource pages offer branded downloads and a bilingual inline media list', () => {
  const brochure = '/specs/soilcreate-inclinometer-product-brochure.pdf'
  const guide = '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf'
  const manuals = {
    'sliding-inclinometer': '/specs/soilcreate-sliding-inclinometer-scis-si-01-a-scis-si-01-b-user-manual.pdf',
    'flexible-inclinometer': '/specs/soilcreate-flexible-inclinometer-scis-fi-02-user-manual.pdf'
  }
  const protocols = {
    '/specs/soilcreate-inclinometer-rs485-proprietary-protocol.pdf?v=20261203': 'SoilCreate - Inclinometer - RS-485 Proprietary Protocol.pdf',
    '/specs/soilcreate-inclinometer-modbus-rtu-protocol.pdf?v=20261203': 'SoilCreate - Inclinometer - Modbus RTU Protocol.pdf'
  }
  const linkedIn = 'https://www.linkedin.com/company/109888328'
  const photo = '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg'
  const sitemap = readFileSync(new URL('../docs/.vitepress/dist/sitemap.xml', import.meta.url), 'utf8')
  for (const prefix of ['', '/es']) {
    const downloads = builtHtml(`${prefix}/downloads/`)
    const media = builtHtml(`${prefix}/media/`)
    assert.ok(downloads.includes('src="/images/shared/hero/download-center-coastal-infrastructure.webp?v=20261203"'))
    assert.ok(media.includes('src="/images/shared/hero/media-forested-slope.webp?v=20261203"'))
    for (const href of [brochure, guide, '/specs/monitoring-product-selection-manual.pdf', ...Object.keys(protocols), ...Object.values(manuals)]) {
      const anchor = [...downloads.matchAll(/<a\b[^>]*>/g)].find(([tag]) => tag.includes(`href="${href}"`))
      assert.match(anchor?.[0] || '', /\bdownload="SoilCreate - [^"]+\.pdf"/, href)
    }
    assert.ok(downloads.includes(`href="${prefix}/media/"`))
    assert.ok(media.includes(`href="${prefix}/downloads/"`))
    assert.ok(media.includes('https://www.youtube.com/channel/UC80anTRbKJSR3-jUU0fbX9g/videos'))
    assert.ok(media.includes('id="how-to-videos"'))
    assert.ok(media.includes('id="company-product-videos"'))
    const softwareDemosStart = media.indexOf('id="software-demos"')
    assert.ok(softwareDemosStart > media.indexOf('id="how-to-videos"'))
    const howTo = media.slice(media.indexOf('id="how-to-videos"'), softwareDemosStart)
    const videoTitles = prefix
      ? ['Inclinómetro SmartWinch', 'Inclinómetro fijo (IPI)', 'Inclinómetro deslizante', 'Inclinómetro flexible']
      : ['SmartWinch Inclinometer', 'In-Place Inclinometer (IPI)', 'Sliding Inclinometer', 'Flexible Inclinometer']
    const positions = videoTitles.map(title => howTo.indexOf(title))
    assert.ok(positions.every((position, i) => position >= 0 && (i === 0 || position > positions[i - 1])))
    assert.equal([...howTo.matchAll(/<a class="sc-video-card"/g)].length, 4)
    for (const id of ['rdYCyIqKbcc', '-ypcJ9JsWag', 'Sx-G2AxnhAs', 'ivXj3ZMVCQA']) {
      assert.ok(howTo.includes(`href="https://www.youtube.com/watch?v=${id}"`))
    }
    const images = [...howTo.matchAll(/<img\s+src="([^"]+)"/g)].map(([, path]) => path)
    assert.equal(new Set(images).size, 4)
    for (const image of images) assert.ok(existsSync(new URL(`../docs/.vitepress/dist${image}`, import.meta.url)), image)
    const softwareDemos = media.slice(softwareDemosStart, media.indexOf('id="company-product-videos"'))
    assert.ok(softwareDemos.includes(prefix ? 'Demostraciones de software' : 'Software Demos'))
    assert.equal([...softwareDemos.matchAll(/<a class="sc-video-card"/g)].length, 2)
    for (const [id, title] of [
      ['9vxMiAKMZOc', prefix ? 'Demostración de la aplicación móvil' : 'Mobile App Demo'],
      ['41aI6sIlqJ4', prefix ? 'Demostración de la plataforma de monitoreo' : 'Monitoring Platform Demo']
    ]) {
      const card = [...softwareDemos.matchAll(/<a class="sc-video-card"[\s\S]*?<\/a>/g)]
        .find(([html]) => html.includes(`href="https://www.youtube.com/watch?v=${id}"`))
      assert.ok(card?.[0].includes(title), id)
    }
    assert.ok(media.includes(prefix ? 'Medios y videos' : 'Media &amp; Video'))
    assert.ok(!media.includes(`href="${prefix}/downloads/#user-manuals"`))
    assert.ok(media.includes('class="sc-linkedin-logo"'))
    assert.ok(!media.includes('c9rvUU3LFIA'))
    const banner = [...media.matchAll(/<a\b[^>]*>/g)].find(([tag]) => tag.includes('class="sc-linkedin-banner"'))
    assert.ok(banner?.[0].includes(`href="${linkedIn}"`))
    for (const href of Object.values(manuals)) {
      assert.ok(existsSync(new URL(`../docs/.vitepress/dist${href}`, import.meta.url)))
    }
    const anchors = [...downloads.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag)
    for (const [href, filename] of Object.entries(protocols)) {
      const matches = anchors.filter(tag => tag.includes(`href="${href}"`))
      assert.equal(matches.length, 1, href)
      assert.ok(matches[0].includes(`download="${filename}"`))
    }
    assert.doesNotMatch(downloads, /href="\/specs\/ipi-(?:fi|saa)-/)
    for (const route of [`${prefix}/downloads/`, `${prefix}/media/`]) assert.ok(sitemap.includes(`<loc>https://soilcreate.com${route}</loc>`), route)
    assert.ok(builtHtml(`${prefix}/products/inclinometer-selector`).includes(`href="${brochure}"`))
    assert.ok(builtHtml(`${prefix}/products/deformation-monitoring/sliding-inclinometer`).includes(`src="${photo}"`))
  }
  assert.ok(existsSync(new URL(`../docs/.vitepress/dist${brochure}`, import.meta.url)))
})

test('products and their catalog link to the localized download center in a new tab', () => {
  const products = JSON.parse(readFileSync(new URL('../docs/.vitepress/theme/data/products.json', import.meta.url))).products
  const inclinometers = products.filter(product => product.href.endsWith('-inclinometer'))
  for (const prefix of ['', '/es']) {
    const catalog = builtHtml(`${prefix}/products/`)
    const heroActions = catalog.match(/class="sc-product-hero-actions"[^>]*>([\s\S]*?)<\/div>/)?.[1]
    assert.ok(heroActions)
    assert.equal([...heroActions.matchAll(/<a\b/g)].length, 2)
    assert.match(heroActions, /href="[^"]*\/products\/inclinometer-selector"/)
    for (const landmark of [heroActions, ...(prefix ? inclinometers : products).map(({ href }) => {
      const html = builtHtml(prefix+href)
      const section = html.match(/id="downloads"[^>]*>([\s\S]*?)<\/section>/)?.[1]
      assert.ok(section, prefix+href)
      assert.equal([...section.matchAll(/<a\b/g)].length, 1, prefix+href)
      return section
    })]) {
      const link = [...landmark.matchAll(/<a\b[^>]*>/g)]
        .find(([tag]) => tag.includes(`href="${prefix}/downloads/"`))
      assert.match(link?.[0] || '', /target="_blank"/)
      assert.doesNotMatch(landmark, /href="\/specs\//)
    }
  }
})

test('contact pages point each selection action at its localized destination', () => {
  for (const prefix of ['', '/es']) {
    const contact = builtHtml(`${prefix}/contact`)
    const panel = contact.indexOf('id="contact-selection-title"')
    const form = contact.indexOf('id="contact-inquiry"')
    assert.ok(contact.includes('src="/images/shared/hero/contact-railway-viaduct.webp?v=20261203"'))
    assert.equal([...contact.matchAll(/<main\b/g)].length, 1)
    assert.ok(panel >= 0 && form > panel)
    const actions = contact.slice(panel, form)
    assert.ok(actions.includes(`href="${prefix}/products/inclinometer-selector"`))
    assert.ok(actions.includes('href="#contact-inquiry"'))
  }
})

test('factory advantages precede the contact map and product enquiry forms, off both homepages', () => {
  const { products } = JSON.parse(readFileSync(new URL('../docs/.vitepress/theme/data/products.json', import.meta.url)))
  for (const prefix of ['', '/es']) {
    assert.ok(!builtHtml(prefix + '/').includes('id="factory-title"'))
    const contact = builtHtml(prefix + '/contact')
    const map = contact.indexOf('id="local-support-map"')
    const factory = contact.indexOf('id="factory-title"')
    assert.ok(factory >= 0 && factory < map, prefix + '/contact')
    assert.equal(contact.match(/id="factory-title"/g)?.length, 1)
    for (const { href } of products) {
      const route = prefix ? englishToSpanishRouteMap.get(href) : href
      if (!route || !route.startsWith(prefix + '/products/')) continue
      const html = builtHtml(route)
      const start = html.indexOf('id="factory-title"')
      const quote = html.indexOf('id="quote-form"')
      assert.ok(start >= 0 && quote > start, route)
      assert.equal(html.match(/id="factory-title"/g)?.length, 1, route)
      const section = html.slice(start, quote)
      assert.equal(section.match(/<figure[ >]/g)?.length, 4, route)
      assert.equal(section.match(/<figcaption[ >]/g)?.length, 4, route)
      assert.ok(!/nepal/i.test(section), route)
      assert.ok(section.includes(prefix ? 'Embalaje para el envío' : 'Packing for shipment'), route)
    }
  }
})
