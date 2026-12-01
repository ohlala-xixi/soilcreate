<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  locale: { type: String, default: 'en' }
})
const model = defineModel({ type: String, default: '' })
const field = ref(null)
const spanish = props.locale === 'es'
const isoFormat = 'Y-m-d'
let picker

function syncDate(value) {
  if (!picker) return
  const selected = picker.selectedDates[0]
  const current = selected ? picker.formatDate(selected, isoFormat) : ''
  if (value === current) return
  if (value) picker.setDate(value, false, isoFormat)
  else picker.clear(false)
}

function clearDate() {
  model.value = ''
  field.value?.focus({ preventScroll: true })
  picker?.close()
}

onMounted(async () => {
  const [{ default: flatpickr }, locale] = await Promise.all([
    import('flatpickr'),
    spanish ? import('flatpickr/dist/l10n/es.js').then(module => module.Spanish) : 'default',
    import('flatpickr/dist/flatpickr.min.css')
  ])
  if (!field.value?.isConnected) return
  picker = flatpickr(field.value, {
    locale,
    disableMobile: true,
    dateFormat: spanish ? 'd/m/Y' : 'm/d/Y',
    ariaDateFormat: spanish ? 'j F Y' : 'F j, Y',
    onChange([date], _text, instance) {
      model.value = date ? instance.formatDate(date, isoFormat) : ''
    }
  })
  syncDate(model.value)
  if (field.value === document.activeElement) picker.open()
})

watch(model, syncDate)
onBeforeUnmount(() => picker?.destroy())
</script>

<template>
  <div class="arrival-date">
    <label :for="id">{{ label }}</label>
    <div class="arrival-date-control" :class="{ 'arrival-date-control--filled': model }">
      <input
        :id="id"
        ref="field"
        type="text"
        :placeholder="spanish ? 'DD/MM/AAAA' : 'MM/DD/YYYY'"
        autocomplete="off"
        readonly
      >
      <span class="arrival-date-icon" aria-hidden="true"></span>
      <button
        v-if="model"
        type="button"
        class="arrival-date-clear"
        :aria-label="spanish ? 'Borrar fecha de llegada' : 'Clear arrival date'"
        @click="clearDate"
      >×</button>
    </div>
  </div>
</template>

<style scoped>
.arrival-date {
  display: grid;
  align-content: end;
  gap: .3rem;
  min-width: 0;
  font-size: .86rem;
  font-weight: 670;
}
.arrival-date-control { position: relative; }
.arrival-date input {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: .55rem 2.4rem .55rem .7rem;
  border: 1px solid #cbd3d9;
  border-radius: 6px;
  background: #fafbfc;
  color: var(--selector-ink);
  font: inherit;
  font-weight: 450;
  cursor: pointer;
}
.arrival-date input::placeholder { color: var(--selector-muted); opacity: 1; }
.arrival-date input:hover { border-color: #889ba7; }
.arrival-date :is(input, button):focus-visible { outline: 2px solid var(--selector-accent); outline-offset: 3px; }
.arrival-date-icon {
  position: absolute;
  top: 50%;
  right: .95rem;
  width: .83rem;
  height: .83rem;
  border: 1.5px solid currentColor;
  border-top-width: 4px;
  border-radius: 2px;
  transform: translateY(-50%);
  pointer-events: none;
}
.arrival-date-control--filled input { padding-right: 4.35rem; }
.arrival-date-control--filled .arrival-date-icon { right: 2.55rem; }
.arrival-date-clear {
  position: absolute;
  inset-block: 0;
  right: .2rem;
  min-width: 2rem;
  padding: 0;
  color: var(--selector-muted);
  font-size: 1.15rem;
  cursor: pointer;
}
.arrival-date-clear:hover { color: var(--selector-accent); }
</style>
