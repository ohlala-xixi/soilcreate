<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { openInquiry } from '../utils/inquiry.js'
import { contactEmail, whatsappLink, whatsappNumber } from '../data/site.js'
import { trackEvent } from '../utils/tracking.js'
import { getEnglishRoute, getSpanishRoute } from '../data/languageRoutes.js'
import { resourceRoute } from '../data/resources.js'

const route = useRoute()
const isSpanish = computed(() => route.path === '/es/' || route.path.startsWith('/es/'))
const menuOpen = ref(false)
const menuButton = ref(null)
const menuLabel = computed(() => isSpanish.value
  ? (menuOpen.value ? 'Cerrar menú' : 'Abrir menú')
  : (menuOpen.value ? 'Close menu' : 'Open menu'))

watch(() => route.path, () => { menuOpen.value = false })

function closeMenuOnEscape() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

function requestQuote() {
  menuOpen.value = false
  openInquiry(isSpanish.value ? 'Consulta general' : 'General Inquiry')
}

const navItems = computed(() => isSpanish.value
  ? [
      { label: 'Inicio', href: '/es/', match: '/es/' },
      { label: 'Acerca de', href: '/es/about', match: '/es/about' },
      { label: 'Productos', href: '/es/products/', match: '/es/products/' },
      { label: 'Casos', href: '/es/cases', match: '/es/cases' },
      { label: 'Soluciones', href: '/es/solutions/', match: '/es/solutions/' },
      { label: 'Recursos', href: resourceRoute('es'), resources: true },
      { label: 'Contacto', href: '/es/contact', match: '/es/contact' }
    ]
  : [
      { label: 'Home', href: '/', match: '/' },
      { label: 'About', href: '/about', match: '/about' },
      { label: 'Products', href: '/products/', match: '/products/' },
      { label: 'Cases', href: '/cases', match: '/cases' },
      { label: 'Solutions', href: '/solutions/', match: '/solutions/' },
      { label: 'Resources', href: resourceRoute('en'), resources: true },
      { label: 'Contact', href: '/contact', match: '/contact' }
    ])

const isProductDetailPath = (path) => path.startsWith('/products/') && path !== '/products/'

const englishHref = computed(() => isSpanish.value ? getEnglishRoute(route.path) || '/' : route.path)
const spanishHref = computed(() => {
  if (isSpanish.value) return route.path
  const translatedRoute = getSpanishRoute(route.path)
  if (translatedRoute) return translatedRoute
  if (isProductDetailPath(route.path)) return route.path
  return '/es/'
})
const logoHref = computed(() => isSpanish.value ? '/es/' : '/')

const isActive = (item) => {
  if (item.resources) return [item.href, resourceRoute(isSpanish.value ? 'es' : 'en', 'media')].includes(route.path)
  if (item.match === '/') return route.path === '/'
  if (item.match === '/es/') return route.path === '/es/'
  if (item.match === '/cases') return route.path === '/cases' || route.path.startsWith('/cases/')
  if (item.match === '/es/cases') return route.path === '/es/cases' || route.path.startsWith('/es/cases/')
  if (item.match === '/solutions/') return route.path === '/solutions/' || route.path.startsWith('/solutions/')
  if (item.match === '/es/solutions/') return route.path === '/es/solutions/' || route.path.startsWith('/es/solutions/')
  return route.path.startsWith(item.match)
}
</script>

<template>
  <div class="sc-top-bar">
    <div class="sc-contact-info">
      <a :href="'mailto:' + contactEmail" @click="trackEvent('email_click', { location: 'top_bar' })">✉ {{ contactEmail }}</a>
      <a :href="whatsappLink" target="_blank" rel="noopener" @click="trackEvent('whatsapp_click', { location: 'top_bar' })">✆ WhatsApp: {{ whatsappNumber }}</a>
    </div>
  </div>

  <header class="sc-header" @keydown.esc="closeMenuOnEscape">
    <a :href="logoHref" class="sc-logo"><img src="/images/logo/soilcreate-icon.png" alt="SoilCreate icon" class="sc-logo-icon" width="32" height="32" decoding="async" />Soil<span>Create</span></a>
    <div class="sc-mobile-header-actions">
      <button ref="menuButton" type="button" class="sc-menu-toggle" :aria-label="menuLabel" :aria-expanded="menuOpen" aria-controls="sc-primary-nav" @click="menuOpen = !menuOpen">
        <span aria-hidden="true"></span>
      </button>
      <button class="sc-btn-quote" type="button" @click="requestQuote">{{ isSpanish ? 'Cotizar' : 'Get a Quote' }}</button>
    </div>
    <nav id="sc-primary-nav" class="sc-nav" :class="{ 'sc-nav--open': menuOpen }" :aria-label="isSpanish ? 'Navegación principal' : 'Primary navigation'">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        :class="{ active: isActive(item) }"
        :aria-current="isActive(item) ? (item.resources && item.href !== route.path ? 'location' : 'page') : undefined"
        @click="menuOpen = false"
      >
        {{ item.label }}
      </a>
      <button class="sc-btn-quote sc-desktop-quote" type="button" @click="requestQuote">
        {{ isSpanish ? 'Cotizar' : 'Get a Quote' }}
      </button>
      <div class="sc-language-switch" role="group" :aria-label="isSpanish ? 'Seleccionar idioma' : 'Choose language'">
        <a
          :href="englishHref"
          class="sc-language-option"
          :class="{ active: !isSpanish }"
          :aria-current="!isSpanish ? 'page' : undefined"
          title="English"
          @click="menuOpen = false"
        >EN</a>
        <a
          :href="spanishHref"
          class="sc-language-option"
          :class="{ active: isSpanish }"
          :aria-current="isSpanish ? 'page' : undefined"
          title="Español"
          @click="menuOpen = false"
        >ES</a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.sc-mobile-header-actions { display: none; }
.sc-header .sc-logo, .sc-nav > a, .sc-header .sc-btn-quote { white-space: nowrap; }
.sc-header .sc-btn-quote { flex: none; }

@media (min-width: 961px) and (max-width: 1200px) {
  .sc-header { gap: 1.1rem; padding-inline: 3.5%; }
  .sc-nav { gap: clamp(.6rem, 1.2vw, 1.35rem); }
  .sc-header .sc-btn-quote { padding-inline: 1rem; }
}

@media (max-width: 960px) {
  .sc-top-bar { display: none; }
  .sc-header {
    box-sizing: border-box;
    height: 60px;
    padding: 0 clamp(.7rem, 3vw, 1.5rem);
    flex-wrap: nowrap;
    gap: .45rem;
  }
  .sc-header .sc-logo { font-size: clamp(1.1rem, 4.7vw, 1.55rem); line-height: 1; }
  .sc-header .sc-logo-icon { width: 22px; height: 26px; margin-right: .35rem; }
  .sc-mobile-header-actions { display: flex; flex: none; align-items: center; gap: .35rem; }
  .sc-mobile-header-actions .sc-btn-quote { min-height: 42px; padding: .45rem .65rem; font-size: .82rem; }
  .sc-menu-toggle {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid var(--sc-gray-border);
    border-radius: 6px;
    color: var(--sc-dark);
    cursor: pointer;
  }
  .sc-menu-toggle span { position: relative; width: 17px; height: 2px; border-radius: 1px; background: currentColor; }
  .sc-menu-toggle span::before, .sc-menu-toggle span::after {
    position: absolute;
    content: '';
    inset-inline: 0;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
  }
  .sc-menu-toggle span::before { top: -5px; }
  .sc-menu-toggle span::after { top: 5px; }
  .sc-menu-toggle[aria-expanded='true'] span { background: transparent; }
  .sc-menu-toggle[aria-expanded='true'] span::before { top: 0; transform: rotate(45deg); }
  .sc-menu-toggle[aria-expanded='true'] span::after { top: 0; transform: rotate(-45deg); }
  .sc-nav {
    position: absolute;
    inset: 100% 0 auto;
    display: none;
    box-sizing: border-box;
    max-height: calc(100dvh - 60px);
    height: auto;
    overflow: auto;
    margin: 0;
    padding: .5rem clamp(.8rem, 3vw, 1.5rem) 1rem;
    gap: 0;
    border-block: 1px solid var(--sc-gray-border);
    background: #fff;
    box-shadow: 0 10px 22px rgb(38 50 61 / 12%);
  }
  .sc-nav--open { display: grid; }
  .sc-nav > a, .sc-nav > a:is(.active, :hover) { min-height: 44px; height: auto; padding-inline: .55rem; border: 0; }
  .sc-nav > a.active { background: var(--sc-gray-light); border-radius: 5px; }
  .sc-nav .sc-language-switch { justify-self: start; margin-top: .45rem; }
  .sc-nav .sc-desktop-quote { display: none; }
}
</style>
