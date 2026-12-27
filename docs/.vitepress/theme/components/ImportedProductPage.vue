<script setup>
import { computed } from 'vue'
import FactoryDelivery from './FactoryDelivery.vue'
import InquiryForm from './InquiryForm.vue'
import TechnologyStack from './TechnologyStack.vue'
import catalog from '../data/products.json'
import { importedProducts } from '../data/importedProducts.js'
import { productPageHtml } from '../data/productPageHtml.js'
import { models, selectorRoute } from '../data/inclinometerSelection.js'
import { resourceRoute } from '../data/resources.js'
import { renderInclinometerSpecifications, specificationTableMarker } from '../data/inclinometerSpecifications.js'
import { spanishCaseCards, spanishProductCards, spanishProductPages } from '../data/spanish.js'
import { getSpanishRoute } from '../data/languageRoutes.js'
import { spanishProductPageHtml } from '../data/spanishProductPageHtml.js'

const props = defineProps({
  product: {
    type: String,
    required: true
  },
  locale: {
    type: String,
    default: 'en'
  }
})

const isInclinometer = computed(() => Object.values(models).some(model => model.id === props.product))
const isSpanish = computed(() => props.locale === 'es')
const item = computed(() => importedProducts[props.product])
const spanishItem = computed(() => spanishProductPages[props.product])
const displayTitle = computed(() => (isSpanish.value && spanishItem.value?.title) || item.value?.title)
const measurementTermsFaq = {
  en: `<details>
  <summary>What is the difference between measurement accuracy, displacement resolution, and angular repeatability?</summary>
  <div class="faq-body">
    <p><strong>Measurement accuracy</strong> describes how close a measured value is to the true or reference value.</p>
    <p><strong>Displacement resolution</strong> is the smallest displacement change the system can distinguish. The standard resolution is 0.01 mm/m. A custom 0.005 mm/m configuration is available.</p>
    <p><strong>Angular repeatability</strong> describes how consistently the sensor reads the same angle under the same conditions. The stated repeatability is &plusmn;0.002&deg;.</p>
    <p>In short: accuracy is closeness to a reference, resolution is the smallest distinguishable change, and repeatability is consistency across repeated measurements. These are different performance measures and should not be treated as interchangeable.</p>
  </div>
</details>`,
  es: `<details>
  <summary>¿Cuál es la diferencia entre la exactitud de medición, la resolución de desplazamiento y la repetibilidad angular?</summary>
  <div class="faq-body">
    <p><strong>Exactitud de medición</strong> indica qué tan cerca está un valor medido del valor verdadero o de referencia.</p>
    <p><strong>Resolución de desplazamiento</strong> es el cambio más pequeño de desplazamiento que el sistema puede distinguir. La resolución de serie es de 0,01 mm/m. Hay una configuración a medida de 0,005 mm/m.</p>
    <p><strong>Repetibilidad angular</strong> indica la consistencia de las lecturas del mismo ángulo bajo las mismas condiciones. La repetibilidad indicada es de &plusmn;0,002&deg;.</p>
    <p>En resumen, la exactitud expresa la cercanía a un valor de referencia; la resolución, el cambio mínimo distinguible; y la repetibilidad, la consistencia entre mediciones repetidas. Son características diferentes y no deben confundirse.</p>
  </div>
</details>`
}
const stockAdvantageBarHtml = {
  en: `<div class="sc-v3-pdp-bar-wrap"><div class="container"><div class="sc-v3-oneline-bar"><div class="sc-v3-oneline-copy"><span><strong class="sc-v3-accent">3,000 m+</strong> <strong>Ready Stock (FI + IPI)</strong> &middot; Dispatch from 3 days</span><span class="sc-v3-oneline-sep" aria-hidden="true">|</span><span><strong class="sc-v3-accent">100%</strong> <strong>In-House R&amp;D</strong> &middot; Zero Black-Box &middot; 16 GB Gap Protection</span></div><a href="#quote-form" class="sc-v3-oneline-cta">Check Stock &amp; Quote &rarr;</a></div></div></div>\n\n`,
  es: `<div class="sc-v3-pdp-bar-wrap"><div class="container"><div class="sc-v3-oneline-bar"><div class="sc-v3-oneline-copy"><span><strong class="sc-v3-accent">3,000 m+</strong> <strong>En stock (FI + IPI)</strong> &middot; Envío desde 3 días</span><span class="sc-v3-oneline-sep" aria-hidden="true">|</span><span><strong class="sc-v3-accent">100%</strong> <strong>I+D propia</strong> &middot; Sin caja negra &middot; Memoria local 16 GB</span></div><a href="#quote-form" class="sc-v3-oneline-cta">Consultar stock y cotizar &rarr;</a></div></div></div>\n\n`
}
const rawHtml = computed(() => {
  let html = (isSpanish.value && spanishProductPageHtml[props.product]) || productPageHtml[props.product] || ''
  if (html.includes(specificationTableMarker)) {
    html = html.replace(specificationTableMarker, renderInclinometerSpecifications(props.product, props.locale))
  }
  if (props.product === 'flexible-inclinometer') {
    const layout = isSpanish.value
      ? '<p>Para un trazado curvo, compare el arco instrumentado con la cuerda láser en los <a href="/es/cases/tunnel-convergence">casos de convergencia de túneles</a>.</p>'
      : '<p>Comparing a shape array inclinometer with a fixed IPI? Review the <a href="/cases/tunnel-convergence">tunnel convergence monitoring cases</a> for curved layouts or use the <a href="/solutions/flexible-inclinometer-specification-guide-for-geotechnical-monitoring-procurement#rfq-worksheet">RFQ worksheet</a> to specify sensing length and cable separately.</p>'
    html = html.replace('<ul class="feature-list">', layout + '<ul class="feature-list">')
    html = html.replace(/(<div class="faq-list reveal">\s*)/, `$1${measurementTermsFaq[isSpanish.value ? 'es' : 'en']}\n      `)
  }
  if (['flexible-inclinometer', 'in-place-inclinometer'].includes(props.product) && html.includes('<!-- ====== OVERVIEW ====== -->')) {
    html = html.replace('<!-- ====== OVERVIEW ====== -->', `${stockAdvantageBarHtml[isSpanish.value ? 'es' : 'en']}<!-- ====== OVERVIEW ====== -->`)
  }
  return html
})
const spanishProductByHref = computed(() => Object.fromEntries(spanishProductCards.map((product) => [product.href.replace('/es', ''), product])))
const localizedHref = (href) => {
  return isSpanish.value ? getSpanishRoute(href) || href : href
}

const copy = computed(() => isSpanish.value
  ? {
      downloads: 'Descargas y recursos',
      downloadCenter: 'Abrir centro de descargas',
      newTab: 'se abre en otra pestaña',
      relatedProducts: 'Productos relacionados',
      relatedCases: 'Aplicaciones y casos de estudio',
      relatedSolutions: 'Soluciones relacionadas',
      catalog: 'Volver al catalogo de productos'
    }
  : {
      downloads: 'Downloads & Resources',
      downloadCenter: 'Open Download Center',
      newTab: 'opens in a new tab',
      relatedProducts: 'Related Products',
      relatedCases: 'Applications & Case Studies',
      relatedSolutions: 'Related Solutions',
      catalog: 'Back to Product Catalog'
    })
const dataChainSectionPattern =
  /<!-- ====== CLOUD-EDGE-DEVICE DATA CHAIN ====== -->\n<section>[\s\S]*?<div class="arch-banner reveal">FULL-CHAIN IN-HOUSE R&amp;D&nbsp;&nbsp;\|&nbsp;&nbsp;NO BLACK-BOX DEPENDENCE&nbsp;&nbsp;\|&nbsp;&nbsp;FULL DATA SOVEREIGNTY<\/div>\n  <\/div>\n<\/section>\n/
const usesSharedTechnologyStack = computed(
  () => props.product === 'data-acquisition-monitoring-cloud' && dataChainSectionPattern.test(rawHtml.value)
)
const rawHtmlBeforeTechnologyStack = computed(() => {
  if (!usesSharedTechnologyStack.value) return rawHtml.value
  return rawHtml.value.split(dataChainSectionPattern)[0] || rawHtml.value
})
const rawHtmlAfterTechnologyStack = computed(() => {
  if (!usesSharedTechnologyStack.value) return ''
  const parts = rawHtml.value.split(dataChainSectionPattern)
  return parts.length > 1 ? parts.slice(1).join('') : ''
})
const productByHref = computed(() => Object.fromEntries(catalog.products.map((product) => [product.href, product])))
const currentHrefByKey = {
  'sliding-inclinometer': '/products/deformation-monitoring/sliding-inclinometer',
  'in-place-inclinometer': '/products/deformation-monitoring/in-place-inclinometer',
  'flexible-inclinometer': '/products/deformation-monitoring/flexible-inclinometer',
  'gnss-monitoring-system': '/products/deformation-monitoring/gnss-monitoring-system',
  'hydrostatic-level-gauge': '/products/settlement-tilt-monitoring/hydrostatic-level-gauge',
  'tiltmeter-series': '/products/settlement-tilt-monitoring/tiltmeter-series',
  'wireless-tilt-vibration': '/products/settlement-tilt-monitoring/wireless-tilt-vibration',
  'vibrating-wire-sensors': '/products/stress-environment-monitoring/vibrating-wire-sensors',
  'data-acquisition-monitoring-cloud': '/products/data-acquisition/data-acquisition-monitoring-cloud'
}

const defaultRelatedCases = {
  deformation: [
    {
      title: 'Deep Foundation Pit Monitoring Cases',
      href: '/cases/deep-foundation-pit',
      category: 'Industry Cases',
      image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
      summary: 'Deep excavation monitoring workflows with displacement, support force, groundwater, and alarms.'
    },
    {
      title: 'Slope and Landslide Monitoring Cases',
      href: '/cases/slope-landslide',
      category: 'Industry Cases',
      image: '/images/case/slope-landslide/geohazard-pipeline-monitoring.jpg',
      summary: 'Deep movement, rainfall, groundwater, and GNSS data for slope risk warning.'
    }
  ],
  settlement: [
    {
      title: 'Deep Foundation Pit Monitoring Cases',
      href: '/cases/deep-foundation-pit',
      category: 'Industry Cases',
      image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
      summary: 'Settlement, displacement, support-force, groundwater, and cloud alarm workflows.'
    },
    {
      title: 'Rail Transit Monitoring Cases',
      href: '/cases/rail-transit',
      category: 'Industry Cases',
      image: '/images/case/rail-transit/rail-transit-hero.jpg',
      summary: 'Metro station and tunnel monitoring across construction and operation stages.'
    }
  ],
  stress: [
    {
      title: 'Water Conservancy and Dam Monitoring Cases',
      href: '/cases/water-dam',
      category: 'Industry Cases',
      image: '/images/case/water-dam/water-dam-hero.jpg',
      summary: 'Long-term deformation, seepage, settlement, and dam-safety monitoring workflows.'
    },
    {
      title: 'Deep Foundation Pit Monitoring Cases',
      href: '/cases/deep-foundation-pit',
      category: 'Industry Cases',
      image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
      summary: 'Integrated excavation monitoring with displacement, force, groundwater, and warnings.'
    }
  ],
  data: [
    {
      title: 'Deep Foundation Pit Monitoring Cases',
      href: '/cases/deep-foundation-pit',
      category: 'Industry Cases',
      image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
      summary: 'Integrated monitoring workflows using sensors, gateways, and cloud alarms.'
    },
    {
      title: 'Slope and Landslide Monitoring Cases',
      href: '/cases/slope-landslide',
      category: 'Industry Cases',
      image: '/images/case/slope-landslide/geohazard-pipeline-monitoring.jpg',
      summary: 'Slope monitoring with deformation, rainfall, groundwater, GNSS, and warnings.'
    }
  ]
}

const defaultRelatedSolutions = {
  deformation: [
    {
      title: 'Inclinometer Selection Guide',
      href: '/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel',
      category: 'Product Guide',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Choose the right inclinometer setup by project risk, installation conditions, and data frequency.'
    },
    {
      title: 'Tunnel Monitoring System',
      href: '/solutions/tunnel-monitoring-system-how-to-track-convergence-and-rock-mass-stability-over-time',
      category: 'Monitoring Application',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Track tunnel convergence, crown settlement, rock mass response, and automated alarms.'
    }
  ],
  settlement: [
    {
      title: 'Bridge Health Monitoring System',
      href: '/solutions/bridge-health-monitoring-system-what-to-track-from-construction-to-operation',
      category: 'Monitoring Application',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Bridge monitoring points, sensor choices, alarm logic, and long-term maintenance data.'
    },
    {
      title: 'Tunnel Monitoring System',
      href: '/solutions/tunnel-monitoring-system-how-to-track-convergence-and-rock-mass-stability-over-time',
      category: 'Monitoring Application',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Convergence, settlement, deformation, and alarm workflows for tunnel projects.'
    }
  ],
  stress: [
    {
      title: 'Dam Safety Monitoring System',
      href: '/solutions/dam-safety-monitoring-system',
      category: 'Monitoring Application',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'How seepage, deformation, rainfall, and water level data work together in dam monitoring.'
    },
    {
      title: 'Deep Excavation Monitoring with Strut Force and Groundwater',
      href: '/solutions/deep-excavation-horizontal-displacement-monitoring-strut-force-settlement-groundwater',
      category: 'Data & Alarms',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Read excavation movement together with strut force, settlement, and groundwater data.'
    }
  ],
  data: [
    {
      title: 'Automated Inclinometer Monitoring System',
      href: '/solutions/automated-inclinometer-monitoring-system-from-sensor-data-to-cloud-alarms',
      category: 'Automation & Monitoring Technology',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'How sensors, data loggers, telemetry, alarm rules, and cloud dashboards work together.'
    },
    {
      title: 'Deep Excavation Monitoring Alarm Values',
      href: '/solutions/deep-excavation-monitoring-alarm-values-why-cumulative-movement-and-rate-both-matter',
      category: 'Data & Alarms',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Why cumulative movement and rate both matter in monitoring alarm values.'
    },
    {
      title: 'Open-Pit Mine Slope Monitoring',
      href: '/solutions/open-pit-mine-slope-monitoring-how-automation-reduces-inspection-blind-spots',
      category: 'Monitoring Application',
      image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
      summary: 'Automation reduces inspection blind spots in slope and mine monitoring.'
    },
    {
      title: 'Solutions',
      href: '/solutions/',
      category: 'Solutions',
      image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
      summary: 'Practical SoilCreate monitoring solutions for critical projects.'
    }
  ]
}

const relatedProducts = computed(() =>
  (item.value?.relatedProducts?.length
    ? item.value.relatedProducts.map((href) => productByHref.value[href]).filter(Boolean)
    : catalog.products.filter((product) => {
        const currentHref = currentHrefByKey[props.product]
        return product.href !== currentHref && product.category === item.value.category
      })
  ).slice(0, 4).map((product) => {
    if (!isSpanish.value) return product
    const spanishProduct = spanishProductByHref.value[product.href]
    return {
      ...product,
      href: localizedHref(product.href),
      name: spanishProduct?.name || product.name,
      summary: spanishProduct?.summary || product.summary
    }
  })
)

const relatedSolutions = computed(() => {
  if (isSpanish.value && spanishItem.value?.relatedSolutions?.length) return spanishItem.value.relatedSolutions.slice(0, 4)
  if (item.value?.relatedSolutions?.length) return item.value.relatedSolutions.slice(0, 4)
  if (item.value.category === 'Deformation Monitoring') return defaultRelatedSolutions.deformation
  if (item.value.category === 'Settlement & Tilt Monitoring') return defaultRelatedSolutions.settlement
  if (item.value.category === 'Stress & Environment Monitoring') return defaultRelatedSolutions.stress
  return defaultRelatedSolutions.data
})

const relatedCases = computed(() => {
  if (item.value?.relatedCases?.length) return item.value.relatedCases.slice(0, 4)
  if (item.value.category === 'Deformation Monitoring') return defaultRelatedCases.deformation
  if (item.value.category === 'Settlement & Tilt Monitoring') return defaultRelatedCases.settlement
  if (item.value.category === 'Stress & Environment Monitoring') return defaultRelatedCases.stress
  return defaultRelatedCases.data
})

const localizedRelatedCases = computed(() =>
  relatedCases.value.map((entry) => {
    const translated = isSpanish.value && spanishCaseCards.find((item) => item.href === entry.href)
    return {
      ...entry,
      ...(translated ? { ...translated, category: 'Casos de estudio', imageAlt: translated.title } : {}),
      href: localizedHref(entry.href)
    }
  })
)

const localizedRelatedSolutions = computed(() =>
  relatedSolutions.value.map((entry) => ({
    ...entry,
    href: localizedHref(entry.href)
  }))
)
</script>

<template>
  <div v-if="item" class="sc-product-detail">
    <div class="sc-product-detail-content">
      <div v-html="rawHtmlBeforeTechnologyStack"></div>
      <section v-if="usesSharedTechnologyStack" class="sc-product-detail-technology">
        <div class="container">
          <TechnologyStack />
        </div>
      </section>
      <div v-if="usesSharedTechnologyStack" v-html="rawHtmlAfterTechnologyStack"></div>
    </div>

    <div class="sc-container sc-pdp-page sc-product-detail-resources">
      <section class="sc-section" id="downloads">
        <h2 class="sc-section-title">{{ copy.downloads }}</h2>
        <a
          class="sc-download-center-link"
          :href="resourceRoute(locale)"
          target="_blank"
          rel="noopener"
          :aria-label="`${copy.downloadCenter} (${copy.newTab})`"
        >{{ copy.downloadCenter }} <span aria-hidden="true">↗</span></a>
      </section>

      <nav v-if="isInclinometer" class="sc-instrument-links" :aria-label="isSpanish ? 'Selección de inclinómetros' : 'Inclinometer selection'">
        <a :href="selectorRoute(locale)">{{ isSpanish ? 'Comparar inclinómetros en el selector' : 'Compare models in the inclinometer selector' }} →</a>
        <a v-if="!isSpanish && product === 'flexible-inclinometer'" href="/solutions/flexible-inclinometer-specification-guide-for-geotechnical-monitoring-procurement">Prepare a flexible inclinometer RFQ →</a>
        <a v-if="product === 'sliding-inclinometer'" :href="isSpanish ? '/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180' : '/solutions/inclinometer-operation-and-error-control-a-field-guide-for-reliable-readings'">
          {{ isSpanish ? 'Comprobar las lecturas A0 y A180' : 'Review survey errors and repeat readings' }} →
        </a>
      </nav>

      <section v-if="relatedProducts.length" class="sc-section">
        <h2 class="sc-section-title">{{ copy.relatedProducts }}</h2>
        <div class="sc-related-grid">
          <a v-for="product in relatedProducts" :key="product.href" :href="product.href" class="sc-related-card">
            <div class="sc-related-img">
              <img :src="product.image" :alt="product.imageAlt || product.name" width="480" height="300" loading="lazy" decoding="async" />
            </div>
            <div class="sc-related-title">{{ product.name }}</div>
            <div class="sc-related-sku">{{ product.sku }}</div>
          </a>
        </div>
      </section>

      <section v-if="localizedRelatedCases.length" class="sc-section">
        <h2 class="sc-section-title">{{ copy.relatedCases }}</h2>
        <div class="sc-related-grid sc-case-related-grid">
          <a v-for="solution in localizedRelatedCases" :key="solution.href" :href="solution.href" class="sc-related-card sc-case-related-card">
            <div class="sc-related-img sc-case-related-img">
              <img v-if="solution.image" :src="solution.image" :alt="solution.imageAlt || solution.title" width="480" height="300" loading="lazy" decoding="async" />
              <span v-else>{{ solution.category || 'Cases' }}</span>
            </div>
            <div class="sc-related-title">{{ solution.title }}</div>
            <div class="sc-related-sku">{{ solution.summary }}</div>
          </a>
        </div>
      </section>

      <section v-if="localizedRelatedSolutions.length" class="sc-section">
        <h2 class="sc-section-title">{{ copy.relatedSolutions }}</h2>
        <div class="sc-related-grid sc-case-related-grid">
          <a v-for="solution in localizedRelatedSolutions" :key="solution.href" :href="solution.href" class="sc-related-card sc-case-related-card">
            <div class="sc-related-img sc-case-related-img">
              <img v-if="solution.image" :src="solution.image" :alt="solution.imageAlt || solution.title" width="480" height="300" loading="lazy" decoding="async" />
              <span v-else>{{ solution.category || 'Solution' }}</span>
            </div>
            <div class="sc-related-title">{{ solution.title }}</div>
            <div class="sc-related-sku">{{ solution.summary }}</div>
          </a>
        </div>
      </section>

      <FactoryDelivery class="sc-section" :locale="props.locale" :inclinometer="isInclinometer" />

      <section class="sc-section" id="quote-form">
        <div v-if="!isSpanish && product === 'in-place-inclinometer'" class="sc-ipi-brief">
          <h2>What to include in your IPI enquiry</h2>
          <p>Send the number and depth of boreholes, casing type and inside diameter, target depths or spacing, logger model and required arrival date. Mark unknowns for review.</p>
          <p><strong>Example request</strong> — “We have three 30 m boreholes with grooved casing in Calgary. Please propose spacing around the movement zone at 12–15 m and check compatibility with our RS-485 logger. Quote the logger separately if needed.”</p>
        </div>
        <InquiryForm :product-name="displayTitle" :locale="props.locale" />
      </section>

      <div class="sc-pdp-bottom-actions">
        <a :href="isSpanish ? '/es/products/' : '/products/'" class="sc-btn-secondary sc-btn-catalog">{{ copy.catalog }}</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sc-instrument-links { display:flex; gap:12px 28px; flex-wrap:wrap; margin:0 0 32px; }
.sc-instrument-links a { color:#99401e; font-weight:650; text-decoration:underline; text-underline-offset:4px; }
.sc-ipi-brief { margin-bottom:24px; padding:18px 22px; border-left:3px solid #d96236; background:#f5f8fa; color:#30424c; }
.sc-ipi-brief h2 { font-size:1.25rem; font-weight:700; }
.sc-ipi-brief p { margin:.6rem 0 0; line-height:1.6; }

.sc-download-center-link {
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  min-height: 44px;
  padding: .72rem 1.1rem;
  border: 1px solid #a64225;
  border-radius: 6px;
  background: #a64225;
  color: #fff;
  font-weight: 720;
  text-decoration: none;
}
.sc-download-center-link:hover { background: #88351d; color: #fff; }
.sc-download-center-link:focus-visible {
  outline: 2px solid #a64225;
  outline-offset: 3px;
}
</style>
