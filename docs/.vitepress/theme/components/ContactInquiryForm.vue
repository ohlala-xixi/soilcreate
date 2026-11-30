<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vitepress'
import { contactEmail, formspreeEndpoint } from '../data/site.js'
import { trackEvent } from '../utils/tracking.js'

const props = defineProps({
  productName: {
    type: String,
    default: 'Contact SoilCreate'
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
      phonePlaceholder: 'ej. +34 600 000 000',
      detailsPlaceholder: 'Comparta el tipo de proyecto, instrumento requerido, pais y requisitos tecnicos.',
      sending: 'Enviando...',
      submit: 'Enviar mensaje',
      urgentLabel: 'Proyecto urgente — priorizar verificación de stock y envío aéreo rápido',
      trustCards: [
        { accent: '3,000 m+', title: 'En stock', sub: 'Inventario SAA e IPI en almacén' },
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
      phonePlaceholder: 'e.g. +1 234 567 8900',
      detailsPlaceholder: 'Please provide details about the products you are interested in...',
      sending: 'Sending...',
      submit: 'Send Message',
      urgentLabel: 'Urgent project schedule — prioritize ready-stock check & fastest air dispatch',
      trustCards: [
        { accent: '3,000 m+', title: 'In Stock', sub: 'SAA & IPI factory inventory' },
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
    urgent_dispatch: urgent.value ? 'yes' : 'no',
    form_name: 'contact_form',
    page_path: route.path.split(/[?#]/)[0],
    form_locale: props.locale
  }

  try {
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

    <label :for="fieldId('message')">{{ copy.details }}</label>
    <textarea
      :id="fieldId('message')"
      v-model="form.message"
      name="message"
      rows="6"
      :placeholder="copy.detailsPlaceholder"
      required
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
