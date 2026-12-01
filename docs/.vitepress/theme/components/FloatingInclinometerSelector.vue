<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { selectorRoute } from '../data/inclinometerSelection.js'
import { selectionCopy } from '../data/inclinometerSelectionCopy.js'

const route = useRoute()
const showShortcut = ref(false)
const locale = computed(() => route.path.startsWith('/es/') ? 'es' : 'en')
const href = computed(() => selectorRoute(locale.value))
const show = computed(() => {
  const path = route.path.replace(/(?:\.html|\/)$/, '')
  return showShortcut.value && path !== href.value && !/\/(?:contact|contacto|quote|cotizacion|site-manager)(?:\/|$)/.test(path)
})

function update() {
  const actions = document.getElementById('home-product-actions')?.getBoundingClientRect()
  const inlineActionsVisible = actions && actions.bottom > 0 && actions.top < window.innerHeight
  showShortcut.value = window.scrollY >= window.innerHeight * .75 && !inlineActionsVisible
}

watch(() => route.path, update, { flush: 'post' })

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <Transition name="sc-selector-float">
    <a v-if="show" :href="href" class="sc-selector-shortcut">
      {{ selectionCopy[locale].title }} <span aria-hidden="true">→</span>
    </a>
  </Transition>
</template>

<style scoped>
.sc-selector-shortcut {
  position: fixed;
  z-index: 40;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1.25rem, calc(env(safe-area-inset-bottom) + .65rem));
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: .8rem;
  box-sizing: border-box;
  min-width: 13.5rem;
  min-height: 52px;
  padding: .45rem .55rem .45rem .95rem;
  color: #fff;
  background: #ad4829;
  border: 1px solid #fff;
  border-radius: 10px;
  box-shadow: 0 5px 16px #71371e40;
  font-size: .94rem;
  font-weight: 750;
  text-decoration: none;
}
.sc-selector-shortcut span {
  display: grid;
  place-items: center;
  flex: none;
  width: 2rem;
  height: 2rem;
  border-radius: 6px;
  background: #ffffff29;
  font-size: 1.15rem;
  line-height: 1;
}
.sc-selector-shortcut:hover { background: #903a21; color: #fff; }
.sc-selector-shortcut:focus-visible { outline: 2px solid #903a21; outline-offset: 3px; }
@media (min-width: 901px) {
  .sc-selector-shortcut { bottom: 3.25rem; }
}
@media (min-width: 1660px) and (min-height: 560px) {
  .sc-selector-shortcut {
    top: 35%;
    right: max(1.25rem, calc((100% - 1480px) / 4));
    bottom: auto;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .sc-selector-float-enter-active, .sc-selector-float-leave-active {
    transition: opacity .18s ease, transform .18s ease;
  }
  .sc-selector-float-enter-from, .sc-selector-float-leave-to {
    opacity: 0;
    transform: translateY(.45rem);
  }
}
</style>
