<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import CompanyCapabilities from './CompanyCapabilities.vue'
import HomeDataSections from './HomeDataSections.vue'
import catalog from '../data/products.json'
import { spanishFeaturedProducts } from '../data/spanish.js'
import { selectorRoute } from '../data/inclinometerSelection.js'
import { selectionCopy } from '../data/inclinometerSelectionCopy.js'

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  }
})

const isSpanish = computed(() => props.locale === 'es')

const englishHeroSlides = [
  {
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    alt: 'Bridge infrastructure monitored with SoilCreate inclinometer systems',
    title: 'Your Inclinometer Specialist for Deep Ground Movement Monitoring'
  },
  {
    image: '/images/home/soilcreate-monitoring-instruments-hero.jpg',
    alt: 'SoilCreate geotechnical monitoring instruments and data acquisition systems',
    title: '5 CATEGORIES · 30+ SENSOR MODELS · CLOUD-EDGE-DEVICE'
  }
]

const spanishHeroSlides = [
  {
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    alt: 'Puente monitoreado con sistemas de inclinómetro SoilCreate',
    title: 'Su especialista en inclinómetros para monitoreo profundo del terreno'
  },
  {
    image: '/images/home/soilcreate-monitoring-instruments-hero.jpg',
    alt: 'Instrumentos SoilCreate de monitoreo geotécnico y adquisición de datos',
    title: '5 CATEGORÍAS · 30+ MODELOS DE SENSORES · CLOUD-EDGE-DEVICE'
  }
]

const copy = computed(() => isSpanish.value
  ? {
      previousHero: 'Mostrar imagen anterior',
      nextHero: 'Mostrar imagen siguiente',
      productsCta: 'Explorar productos',
      engineeringCta: 'Contactar ingeniería',
      consultationProduct: 'Consulta de ingeniería',
      trust: ['✓ PRECISIÓN CALIBRADA', '✓ REGISTRO DE DATOS EN TIEMPO REAL', '✓ INTEGRACIÓN INTELIGENTE', '✓ DURABILIDAD EXTREMA IP68'],
      hotProducts: 'Productos principales',
      viewDetails: 'Ver detalles ➔',
      exploreMore: 'Explorar más',
      checkStockCta: 'Consultar stock y envío →',
      stockInquiryProduct: 'Consulta de stock y envío rápido (FI / IPI)',
      pillars: [
        {
          num: '3,000 m+',
          title: 'Stock · Envío en 3 días',
          desc: 'Inventario combinado FI e IPI listo en almacén: configuraciones estándar calibradas y listas para envío aéreo, sin esperas de 6 a 10 semanas.'
        },
        {
          num: '100%',
          title: 'I+D propia · Control total',
          desc: 'Protocolo abierto RS485/Modbus sin caja negra, respaldado por memoria local de 16 GB y reanudación automática contra pérdida de datos.'
        },
        {
          num: 'Global',
          title: 'Instalación en sitio',
          desc: 'Ingenieros de campo disponibles en todo el mundo para instalación en obra, montaje en sondeo y puesta en marcha del sistema de monitoreo.'
        }
      ],
      primaryActionLabel: 'Casos',
      primaryActionHref: '/es/cases'
    }
  : {
      previousHero: 'Show previous hero image',
      nextHero: 'Show next hero image',
      productsCta: 'Explore Products',
      engineeringCta: 'Contact Engineering',
      consultationProduct: 'Engineering Consultation',
      trust: ['✓ PRECISION CALIBRATED', '✓ REAL-TIME DATA LOGGING', '✓ SMART SYSTEM INTEGRATION', '✓ IP68 EXTREME DURABILITY'],
      hotProducts: 'Our Hot Products',
      viewDetails: 'View Details ➔',
      exploreMore: 'Explore More',
      checkStockCta: 'Check Stock & Dispatch →',
      stockInquiryProduct: 'Ready-Stock Dispatch Inquiry (FI / IPI)',
      pillars: [
        {
          num: '3,000 m+',
          title: 'Ready Stock · 3-Day Dispatch',
          desc: 'Combined FI & IPI factory inventory—standard configs calibrated and air-freight ready without 6–10 week wait times.'
        },
        {
          num: '100%',
          title: 'In-House R&D · Full Control',
          desc: 'Open RS485/Modbus with zero black-box lock-in, backed by 16 GB local buffering & auto-resume against data gaps.'
        },
        {
          num: 'Global',
          title: 'On-Site Installation',
          desc: 'Field engineers available worldwide for on-site borehole deployment, sensor installation, and telemetry commissioning.'
        }
      ],
      primaryActionLabel: 'Cases',
      primaryActionHref: '/cases'
    })

const heroSlides = computed(() => isSpanish.value ? spanishHeroSlides : englishHeroSlides)
const activeHeroSlide = ref(0)
let heroTimer

const currentHeroSlide = computed(() => heroSlides.value[activeHeroSlide.value])

const moveHeroSlide = (step) => {
  activeHeroSlide.value = (activeHeroSlide.value + step + heroSlides.value.length) % heroSlides.value.length
}

onMounted(() => {
  heroTimer = window.setInterval(() => {
    moveHeroSlide(1)
  }, 6500)
})

onBeforeUnmount(() => {
  if (heroTimer) window.clearInterval(heroTimer)
})

const hotProducts = catalog.products
  .filter((product) => ['in-place-inclinometer', 'shape-array', 'sliding-inclinometer'].includes(product.subcategoryId))
  .slice(0, 3)
  .map((product) => ({
    ...product,
    useLabel: {
      'sliding-inclinometer': 'Ideal for Manual Borehole Surveys',
      'in-place-inclinometer': 'Ideal for 24/7 Automated Monitoring',
      'shape-array': 'Ideal for Deep 3D Deformation Monitoring'
    }[product.subcategoryId]
  }))

const localizedHotProducts = computed(() => {
  if (!isSpanish.value) return hotProducts
  return spanishFeaturedProducts.map((product) => ({
    ...product,
    useLabel: {
      'sliding-inclinometer': 'Ideal para mediciones manuales en sondeos',
      'in-place-inclinometer': 'Ideal para monitoreo automatizado 24/7',
      'shape-array': 'Ideal para monitoreo profundo de deformación 3D'
    }[product.subcategoryId]
  }))
})
</script>

<template>
  <section
    class="sc-hero"
    :style="{ '--sc-hero-image': `url('${currentHeroSlide.image}')` }"
    :aria-label="currentHeroSlide.alt"
  >
    <button
      type="button"
      class="sc-hero-arrow sc-hero-arrow--prev"
      :aria-label="copy.previousHero"
      @click="moveHeroSlide(-1)"
    >
      ‹
    </button>
    <button
      type="button"
      class="sc-hero-arrow sc-hero-arrow--next"
      :aria-label="copy.nextHero"
      @click="moveHeroSlide(1)"
    >
      ›
    </button>

    <div class="sc-hero-inner">
      <h1>
        <span>{{ currentHeroSlide.title }}</span>
      </h1>
      <div class="sc-heading-line"></div>
      <div class="sc-hero-actions">
        <a :href="isSpanish ? '/es/products/' : '/products/'" class="sc-btn-primary">{{ copy.productsCta }}</a>
        <button type="button" class="sc-btn-secondary sc-js-enquiry" :data-product="copy.consultationProduct">{{ copy.engineeringCta }}</button>
      </div>
    </div>
  </section>

  <div class="sc-trust-bar" :class="{ 'sc-trust-bar--es': isSpanish }">
    <span v-for="item in copy.trust" :key="item">{{ item }}</span>
  </div>

  <CompanyCapabilities class="sc-home-authority-block" :locale="props.locale" :show-profile="false" :show-services="false" />

  <section class="sc-v3-pillars-band" :aria-label="isSpanish ? 'Ventajas clave de inventario e I+D' : 'Core inventory and R&D advantages'">
    <div class="sc-v3-pillars-inner">
      <div class="sc-v3-pillar-col">
        <div class="sc-v3-pillar-top">
          <span class="sc-v3-pillar-num">{{ copy.pillars[0].num }}</span>
          <span class="sc-v3-pillar-title">{{ copy.pillars[0].title }}</span>
        </div>
        <p class="sc-v3-pillar-desc">{{ copy.pillars[0].desc }}</p>
      </div>
      <div class="sc-v3-pillar-div" aria-hidden="true"></div>
      <div class="sc-v3-pillar-col">
        <div class="sc-v3-pillar-top">
          <span class="sc-v3-pillar-num">{{ copy.pillars[1].num }}</span>
          <span class="sc-v3-pillar-title">{{ copy.pillars[1].title }}</span>
        </div>
        <p class="sc-v3-pillar-desc">{{ copy.pillars[1].desc }}</p>
      </div>
      <div class="sc-v3-pillar-div" aria-hidden="true"></div>
      <div class="sc-v3-pillar-col">
        <div class="sc-v3-pillar-top">
          <span class="sc-v3-pillar-num">{{ copy.pillars[2].num }}</span>
          <span class="sc-v3-pillar-title">{{ copy.pillars[2].title }}</span>
        </div>
        <p class="sc-v3-pillar-desc">{{ copy.pillars[2].desc }}</p>
      </div>
    </div>
  </section>

  <section class="sc-categories">
    <div class="sc-section-title">
      <h2>{{ copy.hotProducts }}</h2>
      <div class="sc-heading-line"></div>
    </div>

    <div class="sc-grid">
      <a v-for="product in localizedHotProducts" :key="product.sku" :href="product.href" class="sc-cat-card">
        <div class="sc-cat-img">
          <img
            :src="product.image"
            :class="{ 'sc-sliding-product-image': product.subcategoryId === 'sliding-inclinometer' }"
            :alt="product.imageAlt || product.name"
            width="480"
            height="320"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="sc-cat-content">
          <h3>{{ product.name }}</h3>
          <p>{{ product.summary }}</p>
          <span class="sc-cat-use-label">
            <span class="sc-cat-use-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M12 2.5 20 5.8v5.7c0 4.6-3.1 8.4-8 10-4.9-1.6-8-5.4-8-10V5.8L12 2.5Z" />
                <path d="m8.2 12.1 2.4 2.4 5.2-5.1" />
              </svg>
            </span>
            <span>{{ product.useLabel }}</span>
          </span>
          <div class="sc-cat-link">{{ copy.viewDetails }}</div>
        </div>
      </a>
    </div>

    <div id="home-product-actions" class="sc-explore-wrapper sc-v3-explore-row sc-home-product-actions">
      <a :href="selectorRoute(locale)" class="sc-v3-btn-ghost sc-home-product-action sc-home-product-action--selection">{{ selectionCopy[isSpanish ? 'es' : 'en'].title }}</a>
      <a :href="isSpanish ? '/es/products/' : '/products/'" class="sc-v3-btn-ghost sc-home-product-action sc-home-product-action--explore">{{ copy.exploreMore }}</a>
      <button type="button" class="sc-v3-btn-ghost sc-home-product-action sc-home-product-action--stock sc-js-enquiry" :data-product="copy.stockInquiryProduct">{{ copy.checkStockCta }}</button>
    </div>
  </section>

  <CompanyCapabilities
    class="sc-home-work-block"
    :show-authority="false"
    :show-profile="false"
    :show-scale-proof="true"
    :show-engineering-capability="true"
    :primary-action-label="copy.primaryActionLabel"
    :primary-action-href="copy.primaryActionHref"
    :locale="props.locale"
  />

  <TrustSection :locale="props.locale" />

  <HomeDataSections :locale="props.locale" />
</template>

<style scoped>
.sc-cat-img img.sc-sliding-product-image { object-fit: contain; }
@media (min-width: 961px) {
  .sc-trust-bar--es {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(.55rem, 1.1vw, 1rem);
    font-size: clamp(.79rem, 1.04vw, .98rem);
    letter-spacing: .035em;
  }
}
.sc-home-product-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  max-width: 790px;
  margin-inline: auto;
  scroll-margin-top: 11rem;
}
.sc-home-product-action {
  box-sizing: border-box;
  min-height: 52px;
  padding: 11px 12px;
  border-color: var(--action-border);
  background: var(--action-fill);
  color: var(--action-ink);
  text-align: center;
  line-height: 1.35;
}
.sc-home-product-action:hover {
  border-color: var(--action-ink);
  background: var(--action-hover);
  color: var(--action-ink);
}
.sc-home-product-action:focus-visible { outline: 2px solid var(--action-ink); outline-offset: 3px; }
.sc-home-product-action--selection {
  --action-ink: #883f25;
  --action-fill: #fff1e9;
  --action-border: #d9a48a;
  --action-hover: #fce2d4;
}
.sc-home-product-action--explore {
  --action-ink: #365375;
  --action-fill: #eef4fb;
  --action-border: #a5b8d2;
  --action-hover: #dfeaf8;
}
.sc-home-product-action--stock {
  --action-ink: #2b5d52;
  --action-fill: #ebf5f0;
  --action-border: #9ebfb3;
  --action-hover: #daede4;
}
@media (max-width: 600px) {
  .sc-home-product-actions { grid-template-columns: minmax(0, 1fr); max-width: 22rem; gap: .6rem; }
}
</style>
