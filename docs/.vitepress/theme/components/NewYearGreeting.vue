<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const spanish = computed(() => lang.value.startsWith('es'))
const dialog = ref(null)
const loadGreeting = ref(false)
const storageKey = 'soilcreate-new-year-2027-seen'
const endsAt = Date.parse('2027-01-06T00:00:00+08:00')
let expiryTimer

onMounted(() => {
  if (Date.now() >= endsAt) return
  try {
    if (window.sessionStorage.getItem(storageKey)) return
  } catch {
    // Display the greeting even if the browser blocks storage.
  }
  loadGreeting.value = true
})

onUnmounted(clearExpiryTimer)

function clearExpiryTimer() {
  window.clearTimeout(expiryTimer)
}

function closeAtExpiry() {
  const remaining = endsAt - Date.now()
  if (remaining > 0) {
    // Browsers limit the delay for one timer to a signed 32-bit integer.
    expiryTimer = window.setTimeout(closeAtExpiry, Math.min(remaining, 2_147_483_647))
  } else {
    dialog.value?.close()
    loadGreeting.value = false
  }
}

function showGreeting() {
  if (Date.now() >= endsAt) {
    loadGreeting.value = false
    return
  }
  const element = dialog.value
  if (!element || typeof element.showModal !== 'function') return
  if (document.documentElement.classList.contains('sc-modal-open')) return

  element.showModal()
  closeAtExpiry()
  try {
    window.sessionStorage.setItem(storageKey, '1')
  } catch {
    // The mounted greeting remains closed once the visitor dismisses it.
  }
}

function dismissOnBackdrop(event) {
  if (event.target === dialog.value) dialog.value.close()
}
</script>

<template>
  <dialog
    v-if="loadGreeting"
    ref="dialog"
    class="sc-new-year-greeting"
    :aria-label="spanish ? 'Saludo de Año Nuevo de SoilCreate' : 'SoilCreate New Year greeting'"
    @click.stop="dismissOnBackdrop"
    @close="clearExpiryTimer"
  >
    <img
      :src="withBase('/images/seasonal/happy-new-year-2027.jpg')"
      :alt="spanish
        ? 'Feliz Año Nuevo 2027. Gracias por colaborar con SoilCreate en 2026.'
        : 'Happy New Year 2027. Thank you for your partnership with SoilCreate in 2026.'"
      width="1536"
      height="1024"
      decoding="async"
      @load="showGreeting"
    >
    <button
      type="button"
      autofocus
      :aria-label="spanish ? 'Cerrar saludo' : 'Close greeting'"
      @click="dialog.close()"
    ><span aria-hidden="true">×</span></button>
  </dialog>
</template>

<style scoped>
:global(html:has(.sc-new-year-greeting[open])) {
  overflow: hidden;
}

.sc-new-year-greeting {
  position: fixed;
  inset: 0;
  width: min(960px, calc(100vw - 24px), calc((100vh - 24px) * 1.5));
  width: min(960px, calc(100vw - 24px), calc((100dvh - 24px) * 1.5));
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 12px;
  background: #10383b;
  box-shadow: 0 16px 56px #0007;
}

.sc-new-year-greeting::backdrop {
  background: rgba(13, 25, 33, .7);
}

.sc-new-year-greeting img {
  display: block;
  width: 100%;
  height: auto;
}

.sc-new-year-greeting button {
  position: absolute;
  top: 8px;
  right: 8px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid #ffffffaa;
  border-radius: 50%;
  background: #10212de8;
  color: white;
  font: 400 30px/1 system-ui, sans-serif;
  cursor: pointer;
}

.sc-new-year-greeting button:hover {
  background: #0c1922;
}

.sc-new-year-greeting button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
