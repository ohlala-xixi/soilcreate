<script setup>
import { recentContent, trackContentAssists } from '../utils/contentAttribution.js'
import { computed, ref } from 'vue'
import { useRoute } from 'vitepress'
import { contactEmail, formspreeEndpoint } from '../data/site.js'
import { trackEvent } from '../utils/tracking.js'

const props = defineProps({
  productName: {
    type: String,
    default: 'Contact SoilCreate'
  },
  projectBrief: {
    type: Object,
    default: null
  },
  locale: {
    type: String,
    default: 'en'
  }
})

const route = useRoute()

const form = ref({
  name: '',
  company: '',
  email: '',
  phone: '',
  message: ''
})
const urgent = ref(false)
const submitting = ref(false)
const status = ref('')
const statusType = ref('success')
const fieldId = (name) => `contact-inquiry-${props.locale || 'en'}-${name}`

const subjectLine = computed(() => 'SoilCreate inquiry: ' + props.productName)
const isSpanish = computed(() => props.locale === 'es')
const copy = computed(() => isSpanish.value
  ? {
      name: 'Nombre *',
      company: 'Empresa / Organizacion',
      email: 'Email *',
      phone: 'WhatsApp / Telefono',
      details: 'Detalles del proyecto / consulta *',
      optionalDetails: 'Detalles del proyecto / consulta (opcional)',
      phonePlaceholder: 'ej. +34 600 000 000',
      detailsPlaceholder: 'Comparta el tipo de proyecto, instrumento requerido, pais y requisitos tecnicos.',
      optionalDetailsPlaceholder: 'Añada la cantidad, el destino o cualquier otro detalle de obra.',
      sending: 'Enviando...',
      submit: 'Enviar mensaje',
      urgentLabel: 'Proyecto urgente — priorizar verificación de stock y envío aéreo rápido',
      trustCards: [
        { accent: '3,000 m+', title: 'En stock', sub: 'Inventario FI e IPI en almacén' },
        { accent: '3 días', title: 'Envío rápido', sub: 'Estándar calibrado' },
        { accent: 'Sin', title: 'caja negra', sub: 'I+D propia · RS485 abierto' }
      ],
      success: 'Mensaje enviado. Nuestro equipo respondera por email.',
      error: 'El envio fallo. Por favor escribanos por email o intente nuevamente.'
    }
  : {
      name: 'Your Name *',
      company: 'Company / Organization',
      email: 'Your Email *',
      phone: 'WhatsApp / Phone',
      details: 'Project Details / Enquiry *',
      optionalDetails: 'Project Details / Enquiry (optional)',
      phonePlaceholder: 'e.g. +1 234 567 8900',
      detailsPlaceholder: 'Please provide details about the products you are interested in...',
      optionalDetailsPlaceholder: 'Add quantity, destination, or other site details.',
      sending: 'Sending...',
      submit: 'Send Message',
      urgentLabel: 'Urgent project schedule — prioritize ready-stock check & fastest air dispatch',
      trustCards: [
        { accent: '3,000 m+', title: 'In Stock', sub: 'FI & IPI factory inventory' },
        { accent: '3-Day', title: 'Fast Dispatch', sub: 'Standard configs, calibrated' },
        { accent: 'Zero', title: 'Black-Box', sub: 'In-house R&D · open RS485' }
      ],
      success: 'Message sent. Our team will respond by email.',
      error: 'Submission failed. Please email us directly or try again later.'
    })

const submit = async () => {
  if (submitting.value) return
  submitting.value = true
  status.value = ''

  // Capture the accepted request's context before awaiting the network.
  const submission = {
    _subject: subjectLine.value,
    subject: subjectLine.value,
    product: props.productName,
    recipient: contactEmail,
    ...form.value,
    message: [form.value.message, props.projectBrief?.message].filter(Boolean).join('\n\n'),
    urgent_dispatch: urgent.value ? 'yes' : 'no',
    form_name: 'contact_form',
    page_path: route.path.split(/[?#]/)[0],
    form_locale: props.locale
  }

  try {
    const touches = recentContent()
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(submission)
    })

    if (!response.ok) throw new Error('Submission failed')

    trackEvent('generate_lead', {
      form_name: submission.form_name,
      product_name: submission.product,
      page_path: submission.page_path,
      form_locale: submission.form_locale
    })
    trackContentAssists(touches)
    form.value = { name: '', company: '', email: '', phone: '', message: '' }
    urgent.value = false
    statusType.value = 'success'
    status.value = copy.value.success
  } catch (error) {
    statusType.value = 'error'
    status.value = copy.value.error
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="sc-form" @submit.prevent="submit">
    <div class="sc-v3-form-trust">
      <div v-for="card in copy.trustCards" :key="card.title" class="sc-v3-form-trust-cell">
        <div class="sc-v3-form-trust-val"><span>{{ card.accent }}</span> {{ card.title }}</div>
        <div class="sc-v3-form-trust-sub">{{ card.sub }}</div>
      </div>
    </div>

    <div class="sc-row">
      <div>
        <label :for="fieldId('name')">{{ copy.name }}</label>
        <input :id="fieldId('name')" v-model="form.name" type="text" name="name" autocomplete="name" required />
      </div>
      <div>
        <label :for="fieldId('company')">{{ copy.company }}</label>
        <input :id="fieldId('company')" v-model="form.company" type="text" name="company" autocomplete="organization" />
      </div>
    </div>

    <div class="sc-row">
      <div>
        <label :for="fieldId('email')">{{ copy.email }}</label>
        <input :id="fieldId('email')" v-model="form.email" type="email" name="email" autocomplete="email" required />
      </div>
      <div>
        <label :for="fieldId('phone')">{{ copy.phone }}</label>
        <input :id="fieldId('phone')" v-model="form.phone" type="tel" name="phone" autocomplete="tel" :placeholder="copy.phonePlaceholder" />
      </div>
    </div>

    <section v-if="projectBrief" class="sc-selection-brief" :aria-labelledby="fieldId('brief')">
      <h3 :id="fieldId('brief')">{{ projectBrief.title }}</h3>
      <div v-if="projectBrief.products.length" class="sc-selection-products">
        <strong>{{ projectBrief.productLabel }}</strong>
        <ul>
          <li v-for="item in projectBrief.products" :key="item.id">
            <a :href="item.href">{{ item.name }} <span>· {{ item.code }}</span></a>
          </li>
        </ul>
      </div>
      <p v-else>{{ projectBrief.reviewNeeded }}</p>
      <dl>
        <div v-for="[label, value] in projectBrief.fields" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
    </section>

    <label :for="fieldId('message')">{{ projectBrief ? copy.optionalDetails : copy.details }}</label>
    <textarea
      :id="fieldId('message')"
      v-model="form.message"
      name="message"
      rows="6"
      :placeholder="projectBrief ? copy.optionalDetailsPlaceholder : copy.detailsPlaceholder"
      :required="!projectBrief"
    />

    <label class="sc-v3-urgent-check sc-v3-urgent-check--contact">
      <input v-model="urgent" type="checkbox" />
      <span>{{ copy.urgentLabel }}</span>
    </label>

    <button type="submit" class="sc-btn-submit" :disabled="submitting">
      {{ submitting ? copy.sending : copy.submit }}
    </button>

    <p v-if="status" class="status" :class="statusType" role="status" aria-live="polite">{{ status }}</p>
  </form>
</template>

<style scoped>
.sc-selection-brief {
  margin: 0 0 1.15rem;
  padding: .95rem 1rem;
  border: 1px solid #d9e3e1;
  border-radius: 9px;
  background: #f3f7f6;
  color: #22383e;
  font-size: .9rem;
  overflow-wrap: anywhere;
}
.sc-selection-brief h3 { margin: 0; color: inherit; font-size: 1rem; }
.sc-selection-brief p { margin: .45rem 0 0; }
.sc-selection-products { margin-top: .5rem; }
.sc-selection-products ul { display: flex; flex-wrap: wrap; gap: .2rem 1rem; list-style: none; margin: .15rem 0 0; padding: 0; }
.sc-selection-products a { color: #265e5a; text-decoration: underline; text-underline-offset: .15em; }
.sc-selection-products a span { white-space: nowrap; }
.sc-selection-brief dl { margin: .65rem 0 0; border-top: 1px solid #d9e3e1; padding-top: .55rem; }
.sc-selection-brief dl div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); gap: .25rem .65rem; }
.sc-selection-brief dl div + div { margin-top: .2rem; }
.sc-selection-brief dt { color: #4d626b; }
.sc-selection-brief dd { margin: 0; }
</style>
