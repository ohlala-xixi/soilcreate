<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { selectorRoute } from '../data/inclinometerSelection.js'
import { inclinometerBrochure, inclinometerSelectionGuide } from '../data/resources.js'
import { openInquiry } from '../utils/inquiry.js'

const route = useRoute()
const eligibleScroll = ref(false)
const expanded = ref(false)
const launcher = ref(null)
const selectorLink = ref(null)
const sessionKey = 'soilcreate-inclinometer-choice-shown'
let hasOpened = false
let autoTimer

const locale = computed(() => route.path.startsWith('/es/') || route.path === '/es' ? 'es' : 'en')
const href = computed(() => selectorRoute(locale.value))
const eligiblePage = computed(() => {
  const path = route.path.replace(/(?:\.html|\/)$/, '')
  return path !== href.value && !/\/(?:contact|contacto|quote|cotizacion|site-manager)(?:\/|$)/.test(path)
})
const visible = computed(() => eligiblePage.value && (eligibleScroll.value || expanded.value))

const copy = computed(() => locale.value === 'es' ? {
  launcher: 'Ayuda para elegir',
  title: 'Encuentre su inclinómetro',
  online: 'Usar el selector',
  onlineNote: 'Responda unas preguntas y vea qué equipos encajan.',
  engineer: 'Consultar con un ingeniero',
  engineerNote: 'Cuéntenos qué necesita medir en su obra.',
  enquiry: 'Asesoría de selección de inclinómetro',
  close: 'Cerrar ayuda de selección'
} : {
  launcher: 'Help me choose',
  title: 'Find the right inclinometer',
  online: 'Use the product selector',
  onlineNote: 'Answer a few questions to see which instruments fit.',
  engineer: 'Ask an engineer',
  engineerNote: 'Tell us what you need to measure on site.',
  enquiry: 'Inclinometer Selection Assistance',
  close: 'Close selection help'
})

async function openAssistant({ focus = false } = {}) {
  if (!visible.value) return
  expanded.value = true
  hasOpened = true
  window.clearTimeout(autoTimer)
  autoTimer = undefined
  try {
    window.sessionStorage.setItem(sessionKey, '1')
  } catch {
    // The prompt is still limited for this mounted instance.
  }
  if (focus) {
    await nextTick()
    selectorLink.value?.focus({ preventScroll: true })
  }
}

async function closeAssistant() {
  expanded.value = false
  await nextTick()
  launcher.value?.focus({ preventScroll: true })
}

async function askEngineer() {
  await closeAssistant()
  openInquiry(copy.value.enquiry)
}

function update() {
  if (!eligiblePage.value) return
  const inView = (element) => {
    const rect = element?.getBoundingClientRect()
    return rect && rect.bottom > 0 && rect.top < window.innerHeight
  }
  const hasInlineHelp = inView(document.getElementById('home-product-actions')) ||
    inView(document.querySelector('.sc-product-detail-resources')) ||
    inView(document.querySelector('.sc-footer'))
  eligibleScroll.value = window.scrollY >= window.innerHeight * .75 && !hasInlineHelp
  if (hasInlineHelp && expanded.value) expanded.value = false

  if (!visible.value || hasOpened) {
    window.clearTimeout(autoTimer)
    autoTimer = undefined
    return
  }
  if (autoTimer !== undefined) return

  autoTimer = window.setTimeout(() => {
    autoTimer = undefined
    const busy = document.documentElement.classList.contains('sc-modal-open') ||
      document.activeElement?.matches('a[href], button, input, textarea, select, [contenteditable="true"]')
    if (!hasOpened && !document.hidden && !busy) openAssistant()
  }, 1100)
}

watch(() => route.path, () => {
  expanded.value = false
  window.clearTimeout(autoTimer)
  autoTimer = undefined
  update()
}, { flush: 'post' })

onMounted(() => {
  try {
    hasOpened = window.sessionStorage.getItem(sessionKey) === '1'
  } catch {
    // Browsers may block session storage.
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})

onUnmounted(() => {
  window.clearTimeout(autoTimer)
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <Transition name="sc-selector-float">
    <div v-if="visible" class="sc-selection-assistant" @keydown.esc.stop="expanded && closeAssistant()">
      <button
        v-show="!expanded"
        ref="launcher"
        type="button"
        class="sc-selection-assistant__launcher"
        :aria-expanded="expanded"
        aria-controls="sc-selection-panel"
        @click="openAssistant({ focus: true })"
      >
        {{ copy.launcher }} <span aria-hidden="true">→</span>
      </button>
      <aside v-show="expanded" id="sc-selection-panel" class="sc-selection-assistant__panel" aria-labelledby="sc-selection-title">
        <h2 id="sc-selection-title">{{ copy.title }}</h2>
        <button type="button" class="sc-selection-assistant__close" :aria-label="copy.close" @click="closeAssistant">×</button>
        <a ref="selectorLink" class="sc-selection-assistant__option sc-selection-assistant__option--primary" :href="href">
          <strong>{{ copy.online }} <span aria-hidden="true">→</span></strong>
          <span>{{ copy.onlineNote }}</span>
        </a>
        <button type="button" class="sc-selection-assistant__option" @click="askEngineer">
          <strong>{{ copy.engineer }} <span aria-hidden="true">→</span></strong>
          <span>{{ copy.engineerNote }}</span>
        </button>
        <a
          class="sc-selection-assistant__download"
          :href="inclinometerSelectionGuide.href"
          :download="inclinometerSelectionGuide.filename"
          type="application/pdf"
        >
          {{ inclinometerSelectionGuide[locale].download }}
        </a>
        <a
          class="sc-selection-assistant__download"
          :href="inclinometerBrochure.href"
          :download="inclinometerBrochure.filename"
          type="application/pdf"
        >
          {{ inclinometerBrochure[locale].download }}
        </a>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.sc-selection-assistant {
  --assistant-ink: #29363e;
  --assistant-accent: #a34125;
  --assistant-surface: #f3f6f7;
  --assistant-line: #dbe3e8;
  position: fixed;
  z-index: 40;
  right: max(.85rem, env(safe-area-inset-right));
  bottom: max(.85rem, calc(env(safe-area-inset-bottom) + .55rem));
  max-width: calc(100% - 1.7rem);
  color: var(--assistant-ink);
}

:global(.sc-modal-open .sc-selection-assistant) { visibility: hidden; }

.sc-selection-assistant__launcher {
  display: flex;
  align-items: center;
  gap: .8rem;
  min-height: 46px;
  padding: .45rem .5rem .45rem .95rem;
  border: 1px solid #fff;
  border-radius: .55rem;
  background: var(--assistant-accent);
  box-shadow: 0 5px 16px #71371e40;
  color: #fff;
  font: inherit;
  font-size: .93rem;
  font-weight: 740;
  cursor: pointer;
}
.sc-selection-assistant__launcher span {
  display: grid;
  place-items: center;
  min-width: 1.9rem;
  min-height: 1.9rem;
  border-radius: .35rem;
  background: #ffffff27;
}

.sc-selection-assistant__panel {
  position: relative;
  box-sizing: border-box;
  width: min(340px, 100%);
  max-height: calc(100dvh - 1.7rem);
  overflow: auto;
  padding: 1.05rem;
  border: 1px solid var(--assistant-line);
  border-top: 4px solid var(--assistant-accent);
  border-radius: .66rem;
  background: #fff;
  box-shadow: 0 12px 36px #18263033;
}

.sc-selection-assistant__panel h2 {
  margin: 0 2.1rem .9rem 0;
  color: inherit;
  font-size: clamp(1.21rem, 2.3vw, 1.42rem);
  font-weight: 760;
  line-height: 1.18;
}
.sc-selection-assistant__close {
  position: absolute;
  top: .48rem;
  right: .48rem;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}
.sc-selection-assistant__close:hover { background: var(--assistant-surface); }

.sc-selection-assistant__option {
  box-sizing: border-box;
  display: grid;
  gap: .23rem;
  width: 100%;
  padding: .65rem .72rem;
  border: 1px solid var(--assistant-line);
  border-radius: .43rem;
  background: var(--assistant-surface);
  color: var(--assistant-ink);
  font: inherit;
  line-height: 1.35;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
}
.sc-selection-assistant__option + .sc-selection-assistant__option { margin-top: .5rem; }
.sc-selection-assistant__option strong { display: flex; justify-content: space-between; gap: .5rem; font-size: .94rem; }
.sc-selection-assistant__option > span { font-size: .82rem; }
.sc-selection-assistant__option:hover { border-color: var(--assistant-accent); color: var(--assistant-ink); }
.sc-selection-assistant__option--primary { border-color: transparent; background: var(--assistant-accent); color: #fff; }
.sc-selection-assistant__option--primary:hover, .sc-selection-assistant__launcher:hover { background: #86321c; color: #fff; }

.sc-selection-assistant__download {
  display: flex;
  align-items: center;
  min-height: 44px;
  margin-top: .65rem;
  padding: .32rem .15rem 0;
  border-top: 1px solid var(--assistant-line);
  color: var(--assistant-accent);
  font-size: .84rem;
  font-weight: 700;
  line-height: 1.35;
  text-decoration: underline;
  text-underline-offset: .17em;
}
.sc-selection-assistant__download + .sc-selection-assistant__download { margin-top: 0; }
.sc-selection-assistant__download:hover { color: #86321c; }

.sc-selection-assistant :is(a, button):focus-visible {
  outline: 2px solid var(--assistant-accent);
  outline-offset: 2px;
}

@media (min-width: 1000px) and (min-height: 650px) {
  .sc-selection-assistant { top: 36%; right: 1.2rem; bottom: auto; }
  .sc-selection-assistant__panel { max-height: 58dvh; }
}
@media (max-width: 450px) {
  .sc-selection-assistant__panel { width: min(310px, calc(100vw - 1.7rem)); }
}
@media (prefers-reduced-motion: no-preference) {
  .sc-selector-float-enter-active, .sc-selector-float-leave-active { transition: opacity .18s ease, transform .18s ease; }
  .sc-selector-float-enter-from, .sc-selector-float-leave-to { opacity: 0; transform: translateX(.45rem); }
}
</style>
