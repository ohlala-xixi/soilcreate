import { defineConfig } from 'vitepress'
import { getEnglishRoute, getSpanishRoute } from './theme/data/languageRoutes.js'

const siteUrl = 'https://soilcreate.com'
const siteName = 'SoilCreate'
const isProductionBuild = process.argv.includes('build')
const geoinflowOverrideUrl = process.env.GEOINFLOW_PUBLIC_URL
const geoinflowOverrideWebsiteId = process.env.GEOINFLOW_WEBSITE_ID
if (isProductionBuild && Boolean(geoinflowOverrideUrl) !== Boolean(geoinflowOverrideWebsiteId)) {
  throw new Error('GEOINFLOW_PUBLIC_URL and GEOINFLOW_WEBSITE_ID must be set together')
}
const geoinflowUrl = (geoinflowOverrideUrl || 'https://stats.soilcreate.com').replace(/\/+$/, '')
const geoinflowWebsiteId = geoinflowOverrideWebsiteId || '1c82c97b-c70d-455c-a0bb-bd9ca82661ac'
if (geoinflowUrl && (!/^https:\/\/[a-z0-9.-]+(?::[0-9]{1,5})?$/i.test(geoinflowUrl) || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(geoinflowWebsiteId))) {
  throw new Error('GEOInflow tracking requires an HTTPS origin and a website UUID')
}
const defaultDescription =
  'Advanced geotechnical monitoring instruments and precision sensor systems for global engineering projects.'
const defaultImage = `${siteUrl}/images/shared/hero/bridge-infrastructure-hero.jpg`
const logoImage = `${siteUrl}/images/logo/site-icon.png`

const stripDuplicateSiteName = (value) => {
  if (!value || typeof value !== 'string') return value
  const brandSuffix = new RegExp(`(?:\\s*\\|\\s*${siteName})+$`, 'i')
  const brandPrefix = new RegExp(`^${siteName}\\s*\\|\\s*`, 'i')
  const title = value.trim().replace(brandSuffix, '').replace(brandPrefix, '').trim()
  return title || siteName
}

const routeFromPage = (page) => {
  const withoutExt = page.replace(/\.md$/, '')
  if (withoutExt === 'index') return '/'
  if (withoutExt.endsWith('/index')) return `/${withoutExt.slice(0, -'/index'.length)}/`
  return `/${withoutExt.replace(/^\//, '')}`
}

const absoluteUrl = (path) => new URL(path, siteUrl).toString()

const imageFromFrontmatter = (frontmatter) => {
  const image = frontmatter.ogImage || frontmatter.image
  if (!image) return defaultImage
  if (/^https?:\/\//.test(image)) return image
  return absoluteUrl(image)
}

const stripTrailingSlash = (url) => url.replace(/\/$/, '')

const isSpanishRoute = (route) => route === '/es/' || route.startsWith('/es/')
const languageForRoute = (route) => isSpanishRoute(route) ? 'es-ES' : 'en-US'
const languageForPage = (page, frontmatter = {}) => frontmatter.lang || languageForRoute(routeFromPage(page))
const localeForRoute = (route) => isSpanishRoute(route) ? 'es_ES' : 'en_US'

const alternateLinksForRoute = (route) => {
  const englishRoute = isSpanishRoute(route) ? getEnglishRoute(route) : route
  const spanishRoute = isSpanishRoute(route) ? route : getSpanishRoute(route)
  if (!englishRoute || !spanishRoute) return []

  return [
    ['link', { rel: 'alternate', hreflang: 'en', href: absoluteUrl(englishRoute) }],
    ['link', { rel: 'alternate', hreflang: 'es', href: absoluteUrl(spanishRoute) }],
    ['link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(englishRoute) }]
  ]
}

const breadcrumbSchema = (canonical, pageTitle) => {
  const path = new URL(canonical).pathname
  const segments = path.split('/').filter(Boolean)
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteUrl
    }
  ]

  let currentPath = ''
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`
    const itemPath = segment === 'case-studies' && index === 0 ? '/solution' : currentPath
    items.push({
      '@type': 'ListItem',
      position: index + 2,
      name: index === segments.length - 1 ? pageTitle : segment === 'case-studies' ? 'Solutions' : segment.replace(/-/g, ' '),
      item: stripTrailingSlash(absoluteUrl(itemPath))
    })
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
  }
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: logoImage,
  email: 'sales@soilcreate.com',
  sameAs: [
    'https://www.linkedin.com/company/109888328',
    'https://www.youtube.com/channel/UC80anTRbKJSR3-jUU0fbX9g/videos',
    'https://github.com/ohlala-xixi/soilcreate-controller',
    'https://github.com/ohlala-xixi/inclinometer-csv-plotter'
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'sales@soilcreate.com',
      telephone: '+86-153-5604-6033',
      availableLanguage: ['English', 'Spanish', 'Chinese']
    }
  ]
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  publisher: {
    '@id': `${siteUrl}/#organization`
  },
  inLanguage: 'en-US'
}

const productSchema = (frontmatter, canonical, pageTitle, pageDescription, image, language) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: pageTitle,
  description: pageDescription,
  image,
  sku: frontmatter.model || frontmatter.sku,
  category: [frontmatter.category, frontmatter.subcategory].filter(Boolean).join(' > '),
  brand: {
    '@type': 'Brand',
    name: siteName
  },
  manufacturer: {
    '@id': `${siteUrl}/#organization`
  },
  url: canonical,
  inLanguage: language,
  additionalProperty: (frontmatter.specs || []).map((spec) => ({
    '@type': 'PropertyValue',
    name: spec.label || spec.key || spec.parameter,
    value: spec.value
  })).filter((item) => item.name && item.value)
})

const articleSchema = (frontmatter, canonical, pageTitle, pageDescription, image, language) => {
  const datePublished = frontmatter.datePublished || frontmatter.published
  const dateModified = frontmatter.dateModified || frontmatter.updated || datePublished
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: pageTitle,
    description: pageDescription,
    ...(frontmatter.answerFirst ? { abstract: frontmatter.answerFirst } : {}),
    image,
    author: {
      '@type': 'Organization',
      name: siteName,
      url: `${siteUrl}/about`
    },
    publisher: {
      '@id': `${siteUrl}/#organization`
    },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    mainEntityOfPage: canonical,
    inLanguage: language,
    about: frontmatter.industry || frontmatter.projectType || 'Geotechnical monitoring'
  }
}

const faqPageSchema = (frontmatter, canonical, language) => {
  const faqs = Array.isArray(frontmatter.faqs) ? frontmatter.faqs : []
  const mainEntity = faqs
    .map((faq) => ({
      question: String(faq?.question || '').trim(),
      answer: String(faq?.answer || '').trim()
    }))
    .filter((faq) => faq.question && faq.answer)
    .map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))

  if (!mainEntity.length) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntityOfPage: canonical,
    inLanguage: language,
    mainEntity
  }
}

const schemaForPage = ({ frontmatter, canonical, pageTitle, pageDescription, image, route }) => {
  const schemas = [breadcrumbSchema(canonical, pageTitle)]
  const language = languageForRoute(route)

  if (route === '/' || route === '/es/') {
    schemas.push(organizationSchema, { ...websiteSchema, inLanguage: language })
  }

  if (frontmatter.layout === 'product' || frontmatter.schemaType === 'product') {
    schemas.push(productSchema(frontmatter, canonical, pageTitle, pageDescription, image, language))
  }

  if (frontmatter.layout === 'case-study' || frontmatter.layout === 'seo-article') {
    schemas.push(articleSchema(frontmatter, canonical, pageTitle, pageDescription, image, language))
  }

  const faqSchema = faqPageSchema(frontmatter, canonical, language)
  if (faqSchema) schemas.push(faqSchema)

  return schemas
}

export default defineConfig({
  lang: 'en-US',
  locales: {
    root: { label: 'English', lang: 'en-US' },
    es: { label: 'Español', lang: 'es-ES' }
  },
  title: siteName,
  titleTemplate: ':title | SoilCreate',
  description: defaultDescription,
  srcExclude: isProductionBuild ? ['tools/**'] : [],
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  themeConfig: {
    siteTitle: siteName,
    nav: [],
    sidebar: {},
    socialLinks: [],
    footer: false
  },
  head: [
    [
      'script',
      {},
      `(function () {
  const productionHosts = ['soilcreate.com', 'www.soilcreate.com'];
  const isProduction = productionHosts.includes(location.hostname);
  let referrer = '';
  try { referrer = new URL(document.referrer).hostname; } catch {}
  let internal = !isProduction || ['localhost', '127.0.0.1', '[::1]'].includes(referrer);
  // A local editor may open the public URL. Suppress only its tab, never an entire country.
  if (isProduction) {
    try {
      const key = 'sc-local-preview';
      if (internal) sessionStorage.setItem(key, '1');
      else if (referrer && !productionHosts.includes(referrer)) sessionStorage.removeItem(key);
      else internal = sessionStorage.getItem(key) === '1';
    } catch {}
  }
  window.scLocalPreview = internal;
  if (internal) return;
  ${isProductionBuild && geoinflowUrl ? `
  const stats = document.createElement('script');
  stats.src = '${geoinflowUrl}/script.js';
  stats.setAttribute('data-website-id', '${geoinflowWebsiteId}');
  stats.async = true;
  document.head.appendChild(stats);` : ''}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-KBD5FBWBZK');
  window.dataLayer.push({'gtm.start': Date.now(), event:'gtm.js'});
  for (const path of ['gtag/js?id=G-KBD5FBWBZK', 'gtm.js?id=GTM-NXV7CZGC']) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/' + path;
    document.head.appendChild(script);
  }
})();`
    ],
    ['link', { rel: 'icon', href: '/images/logo/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/images/logo/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/images/logo/favicon-16x16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/images/logo/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#3A474E' }],
    ['meta', { name: 'robots', content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' }],
    ['meta', { name: 'msvalidate.01', content: '846F783EB3AF0E5B2F18C87B27F8DE20' }],
    ['meta', { name: 'author', content: siteName }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  transformPageData(pageData) {
    pageData.title = stripDuplicateSiteName(pageData.frontmatter?.searchTitle?.trim() || pageData.title)
  },
  transformHtml(html, _id, { page, pageData }) {
    const language = languageForPage(page, pageData.frontmatter || {})
    return html.replace(/<html\b[^>]*\blang="[^"]*"/, `<html lang="${language}"`)
  },
  transformHead({ page, pageData, title, description }) {
    const frontmatter = pageData.frontmatter || {}
    const route = routeFromPage(page)
    const canonical = frontmatter.canonical || absoluteUrl(route)
    const pageTitle = stripDuplicateSiteName(title || frontmatter.title || siteName)
    const pageDescription = description || frontmatter.description || defaultDescription
    const image = imageFromFrontmatter(frontmatter)
    const language = languageForPage(page, frontmatter)
    const robots = frontmatter.noindex
      ? 'noindex,nofollow'
      : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'

    const schemas = schemaForPage({ frontmatter, canonical, pageTitle, pageDescription, image, route })

    return [
      ['link', { rel: 'canonical', href: canonical }],
      ...alternateLinksForRoute(route),
      ['meta', { name: 'robots', content: robots }],
      ['meta', { property: 'og:locale', content: localeForRoute(route) }],
      ['meta', { property: 'og:type', content: frontmatter.layout === 'case-study' || frontmatter.layout === 'seo-article' ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: image }],
      ['meta', { name: 'language', content: language }],
      ...schemas.map((schema) => [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(schema)
      ])
    ]
  }
})
