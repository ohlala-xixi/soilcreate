<script setup>
import { computed, ref } from 'vue'

const fields = [
  ['Movement to measure', 'e.g. Embankment settlement'],
  ['Layout and quantity', 'e.g. Two lines of 30 m'],
  ['Coverage and spacing', 'Key zones, segment lengths'],
  ['Casing and access', 'Inside diameter, bends, access'],
  ['Water exposure', 'Water head and duration'],
  ['Data and power', 'Logger, interval, power'],
  ['Acceptance documents', 'Calibration, exports, tests'],
  ['Delivery', 'City, country, arrival date']
]
const entries = ref(fields.map(() => ''))
const message = ref('')
const manual = ref(false)
const brief = computed(() => [
  'Request for quotation — flexible inclinometer',
  ...fields.map(([label], i) => label + ': ' + (entries.value[i].trim() || 'To confirm')),
  'Please itemize the array, accessories, logger, software, support and freight. List any exclusions and confirm dispatch and transit times separately.'
].join('\n'))

async function copy() {
  try {
    await navigator.clipboard.writeText(brief.value)
    message.value = 'Copied. Paste the brief into your enquiry.'
    manual.value = false
  } catch {
    manual.value = true
    message.value = 'Select and copy the text below, or download the file.'
  }
}
function download() {
  const file = URL.createObjectURL(new Blob([brief.value], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = file
  link.download = 'SoilCreate-Flexible-Inclinometer-RFQ.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(file), 1000)
}
</script>

<template>
  <div class="fi-brief">
    <div class="fi-fields">
      <label v-for="([label, hint], i) in fields" :key="label">
        {{ label }}
        <input v-model="entries[i]" :placeholder="hint" maxlength="240" @input="message = ''">
      </label>
    </div>
    <div class="fi-actions">
      <button type="button" @click="copy">Copy RFQ</button>
      <button type="button" @click="download">Download TXT</button>
      <a href="/products/deformation-monitoring/flexible-inclinometer#quote-form" target="_blank" rel="noopener">Open enquiry form ↗</a>
    </div>
    <div role="status">{{ message }}</div>
    <textarea v-if="manual" aria-label="Quotation brief" readonly rows="10" :value="brief" />
  </div>
</template>

<style scoped>
.fi-brief { padding:clamp(14px,3vw,24px); border:1px solid #d4dfe3; border-radius:10px; background:#f6f9fa; color:#263941; font-size:15px; }
.fi-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:15px 20px; }
.fi-fields label { font-weight:650; min-width:0; }
.fi-brief input,.fi-brief textarea { display:block; box-sizing:border-box; width:100%; margin-top:5px; padding:10px; border:1px solid #bbcbd2; background:white; border-radius:5px; color:inherit; line-height:1.5; font-size:16px; font-weight:400; }
.fi-brief input::placeholder { color:#586b76; }
.fi-actions { display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin:22px 0 4px; }
.fi-actions button { border:1px solid #9bb0bc; border-radius:6px; background:white; color:#263941; padding:10px 15px; min-height:44px; font-weight:650; cursor:pointer; }
.fi-actions button:first-child { background:#ae411e; border-color:#ae411e; color:white; }
.fi-brief :focus-visible { outline:3px solid #006c74; outline-offset:2px; }
.fi-actions button:hover { border-color:#914021; box-shadow:0 1px 4px #243c4a26; }
@media(max-width:740px) { .fi-fields { grid-template-columns:minmax(0,1fr); } }
</style>
