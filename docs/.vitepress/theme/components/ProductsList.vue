<script setup>
import { computed, ref } from 'vue'
import catalog from '../data/products.json'
import { spanishCategories, spanishProductCards } from '../data/spanish.js'
import { selectorRoute } from '../data/inclinometerSelection.js'
import { inclinometerSelectionGuide } from '../data/inclinometerSpecifications.js'
import { inclinometerBrochure, resourceRoute } from '../data/resources.js'
import { openInquiry } from '../utils/inquiry.js'

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  }
})

const isSpanish = computed(() => props.locale === 'es')
const guideLabel = computed(() => (isSpanish.value ? inclinometerSelectionGuide.es : inclinometerSelectionGuide.en).download)
const categories = computed(() => isSpanish.value ? spanishCategories : catalog.categories)
const products = computed(() => isSpanish.value ? spanishProductCards : catalog.products)
const activeFilter = ref('all')
const openCategoryIds = ref(new Set(catalog.categories.map((category) => category.id)))

const copy = computed(() => isSpanish.value
  ? {
      title: 'Productos',
      intro: 'Cinco categorias, una cadena completa de monitoreo: desde deformacion, asentamiento, esfuerzo y sensores ambientales hasta adquisicion de datos e integracion con plataforma.',
      sidebar: 'Categorias de productos',
      sidebarAria: 'Categorias de productos',
      all: 'Todos los productos',
      collapse: 'Contraer categoria',
      expand: 'Expandir categoria',
      selector: 'Selección rápida de inclinómetro',
      manual: 'Descargar manual de seleccion',
      downloadCenter: 'Centro de descargas',
      viewDetails: 'Ver detalles',
      quote: 'Cotizar',
      emptyTitle: 'No hay productos directos en esta categoría',
      emptyCopy: 'Seleccione una subcategoría relacionada o vuelva a todos los productos.',
      stockBarStockNum: '3,000 m+',
      stockBarStockLabel: 'En stock (FI + IPI)',
      stockBarStockNote: 'Envío desde 3 días',
      stockBarTechNum: '100%',
      stockBarTechLabel: 'I+D propia',
      stockBarTechNote: 'Sin caja negra · Memoria local 16 GB',
      stockBarCta: 'Consultar stock y envío →',
      stockBarProduct: 'Consulta de stock y envío rápido (FI / IPI)'
    }
  : {
      title: 'Products',
      intro: 'Five categories, one complete monitoring chain from deformation, settlement, stress and environment sensing to data acquisition and software platform integration.',
      sidebar: 'Product Categories',
      sidebarAria: 'Product categories',
      all: 'All Products',
      collapse: 'Collapse category',
      expand: 'Expand category',
      selector: 'Quick Inclinometer Selector',
      manual: 'Download Selection Manual',
      downloadCenter: 'Download Center',
      viewDetails: 'View Details',
      quote: 'Quote',
      emptyTitle: 'No direct products in this category',
      emptyCopy: 'Choose a related subcategory or return to all products.',
      stockBarStockNum: '3,000 m+',
      stockBarStockLabel: 'Ready Stock (FI + IPI)',
      stockBarStockNote: 'Dispatch from 3 days',
      stockBarTechNum: '100%',
      stockBarTechLabel: 'In-House R&D',
      stockBarTechNote: 'Zero Black-Box · 16 GB Gap Protection',
      stockBarCta: 'Check Stock & Dispatch →',
      stockBarProduct: 'Ready-Stock Dispatch Inquiry (FI / IPI)'
    })

const productFilterIds = (product) => [
  product.categoryId,
  product.subcategoryId,
  ...(product.categoryIds || []),
  ...(product.subcategoryIds || [])
].filter(Boolean)

const categoryCounts = computed(() => {
  const counts = { all: products.value.length }
  for (const product of products.value) {
    for (const filterId of new Set(productFilterIds(product))) {
      counts[filterId] = (counts[filterId] || 0) + 1
    }
  }
  return counts
})

const filteredProducts = computed(() => {
  if (activeFilter.value === 'all') return products.value
  return products.value.filter((product) => productFilterIds(product).includes(activeFilter.value))
})

const setFilter = (filterId) => {
  activeFilter.value = filterId
  const parent = categories.value.find((category) => category.children?.some((child) => child.id === filterId))
  if (parent) {
    openCategoryIds.value = new Set([...openCategoryIds.value, parent.id])
  }
}

const isCategoryOpen = (categoryId) => openCategoryIds.value.has(categoryId)

const toggleCategory = (categoryId) => {
  const next = new Set(openCategoryIds.value)
  if (next.has(categoryId)) {
    next.delete(categoryId)
  } else {
    next.add(categoryId)
  }
  openCategoryIds.value = next
}
</script>

<template>
  <div class="sc-products-hero">
    <div class="sc-products-hero-inner">
      <h1>{{ copy.title }}</h1>
      <div class="sc-heading-line"></div>
      <p>{{ copy.intro }}</p>
      <div class="sc-product-hero-actions">
        <a :href="selectorRoute(locale)" class="sc-products-manual-download sc-product-selector-entry">{{ copy.selector }} <span aria-hidden="true">→</span></a>
        <a
          href="/specs/monitoring-product-selection-manual.pdf"
          class="sc-products-manual-download"
          download
          type="application/pdf"
        >{{ copy.manual }}</a>
        <a
          :href="inclinometerSelectionGuide.href"
          class="sc-products-manual-download sc-products-guide-download"
          download
          type="application/pdf"
        >{{ guideLabel }}</a>
      </div>
      <div class="sc-product-resource-links">
        <a :href="inclinometerBrochure.href" download type="application/pdf">{{ inclinometerBrochure[isSpanish ? 'es' : 'en'].download }}</a>
        <a :href="resourceRoute(locale)">{{ copy.downloadCenter }} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>

  <main class="sc-container sc-products-page">
    <div class="sc-v3-oneline-bar sc-v3-oneline-bar--catalog">
      <div class="sc-v3-oneline-copy">
        <span><strong class="sc-v3-accent">{{ copy.stockBarStockNum }}</strong> <strong>{{ copy.stockBarStockLabel }}</strong> · {{ copy.stockBarStockNote }}</span>
        <span class="sc-v3-oneline-sep" aria-hidden="true">|</span>
        <span><strong class="sc-v3-accent">{{ copy.stockBarTechNum }}</strong> <strong>{{ copy.stockBarTechLabel }}</strong> · {{ copy.stockBarTechNote }}</span>
      </div>
      <button type="button" class="sc-v3-oneline-cta" @click="openInquiry(copy.stockBarProduct)">{{ copy.stockBarCta }}</button>
    </div>

    <div class="sc-catalog-layout">
      <aside class="sc-sidebar" :aria-label="copy.sidebarAria">
        <div class="sc-sidebar-header">{{ copy.sidebar }}</div>
        <ul class="sc-category-list">
          <li class="sc-has-submenu">
            <button
              class="sc-category-title"
              :class="{ active: activeFilter === 'all' }"
              type="button"
              @click="setFilter('all')"
            >
              {{ copy.all }} ({{ categoryCounts.all }})
            </button>
          </li>

          <li v-for="category in categories" :key="category.id" class="sc-has-submenu">
            <div class="sc-category-row">
              <button
                class="sc-category-title"
                :class="{ active: activeFilter === category.id }"
                type="button"
                @click="setFilter(category.id)"
              >
                {{ category.label }} ({{ categoryCounts[category.id] || 0 }})
              </button>
              <button
                class="sc-category-toggle"
                type="button"
                :aria-expanded="isCategoryOpen(category.id)"
                :aria-label="isCategoryOpen(category.id) ? copy.collapse : copy.expand"
                @click="toggleCategory(category.id)"
              >
                {{ isCategoryOpen(category.id) ? '−' : '+' }}
              </button>
            </div>
            <ul v-show="isCategoryOpen(category.id)" class="sc-submenu">
              <li v-for="child in category.children" :key="child.id">
                <button
                  class="sc-sub-item"
                  :class="{ active: activeFilter === child.id }"
                  type="button"
                  @click="setFilter(child.id)"
                >
                  {{ child.label }}
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </aside>

      <section class="sc-product-grid-area">
        <div v-if="filteredProducts.length" class="sc-grid">
          <article v-for="product in filteredProducts" :key="product.sku" class="sc-product-card">
            <a :href="product.href" class="sc-card-image">
              <img
                v-if="product.image"
                :src="product.image"
                :alt="product.imageAlt || product.name"
                width="480"
                height="300"
                loading="lazy"
                decoding="async"
              />
              <span v-else>[ Image: {{ product.name }} ]</span>
            </a>
            <div class="sc-card-sku">{{ product.sku }}</div>
            <h3 class="sc-card-title">
              <a :href="product.href">{{ product.name }}</a>
            </h3>
            <p class="sc-card-summary">{{ product.summary }}</p>
            <div class="sc-card-actions">
              <a :href="product.href" class="sc-card-link">{{ copy.viewDetails }}</a>
              <button type="button" class="sc-card-quote" @click="openInquiry(product.name)">{{ copy.quote }}</button>
            </div>
          </article>
        </div>
        <div v-else class="sc-product-empty" role="status">
          <h2>{{ copy.emptyTitle }}</h2>
          <p>{{ copy.emptyCopy }}</p>
          <button type="button" class="sc-card-quote" @click="setFilter('all')">{{ copy.all }}</button>
        </div>
      </section>
    </div>
  </main>
</template>


<style scoped>
.sc-product-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .65rem;
  margin-top: 1.3rem;
}
.sc-product-hero-actions .sc-products-manual-download { margin-top: 0; }
.sc-product-selector-entry {
  gap: .5em;
  background: #fff;
  color: #28383e;
  border: 1px solid #fff;
}
.sc-product-selector-entry:hover,
.sc-product-selector-entry:focus-visible {
  background: #eaf0ee;
  color: #24383c;
}
.sc-product-hero-actions .sc-products-guide-download {
  box-sizing: border-box;
  max-width: 100%;
  border: 1px solid #ffffffaa;
  background: #ffffff15;
  color: #fff;
  text-align: center;
}
.sc-product-hero-actions .sc-products-guide-download:hover,
.sc-product-hero-actions .sc-products-guide-download:focus-visible {
  background: #ffffff30;
}
.sc-product-resource-links { display: flex; flex-wrap: wrap; gap: .35rem 1.2rem; margin-top: .65rem; }
.sc-product-resource-links a {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  min-height: 38px;
  color: #fff;
  font-size: .9rem;
  font-weight: 690;
  text-decoration: underline;
  text-underline-offset: .2em;
}
</style>
