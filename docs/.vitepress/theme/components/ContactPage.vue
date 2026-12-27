<script setup>
import { computed } from 'vue'
import FactoryDelivery from './FactoryDelivery.vue'
import ContactInquiryForm from './ContactInquiryForm.vue'
import GlobalSupportMap from './GlobalSupportMap.vue'
import PhotoPageHero from './PhotoPageHero.vue'
import { selectorRoute } from '../data/inclinometerSelection.js'
import { contactEmail, whatsappLink, whatsappNumber } from '../data/site.js'
import { trackEvent } from '../utils/tracking.js'

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  }
})

const isSpanish = computed(() => props.locale === 'es')
const copy = computed(() => isSpanish.value
  ? {
      title: 'Contactar con SoilCreate',
      intro: 'Comparta su proyecto, los instrumentos requeridos y el país de destino. SoilCreate responderá por email o WhatsApp.',
      email: 'Email',
      phone: 'WhatsApp / Telefono',
      office: 'Sede',
      selectionTitle: '¿Qué inclinómetro necesita?',
      selector: 'Usar el selector de productos',
      selectorDetails: 'Responda unas preguntas para ver qué equipos se adaptan a su proyecto.',
      engineer: 'Consultar con un ingeniero',
      engineerDetails: 'Cuéntenos qué necesita medir. Puede enviar la consulta aunque aún no haya elegido un modelo.',
      localSupport: 'Soporte técnico local',
      localSupportDetails: 'Si necesita soporte local, contáctenos para obtener soporte técnico local en su región.',
      formTitle: 'Cuéntenos sobre su proyecto',
      productName: 'Consulta SoilCreate',
      eventSuffix: 'contact_page_es'
    }
  : {
      title: 'Contact SoilCreate',
      intro: 'Share your project type, target instruments, and destination country. SoilCreate will respond by email or WhatsApp.',
      email: 'Email Enquiries',
      phone: 'WhatsApp / Phone',
      office: 'Headquarters',
      selectionTitle: 'Find the right inclinometer',
      selector: 'Use the product selector',
      selectorDetails: 'Answer a few questions to see which instruments fit your project.',
      engineer: 'Ask an engineer',
      engineerDetails: 'Tell us what you need to measure, even if you haven’t chosen a model.',
      localSupport: 'Local technical support',
      localSupportDetails: 'Need local support? Contact us to connect with our local technical support team.',
      formTitle: 'Tell us about your project',
      productName: 'Contact SoilCreate',
      eventSuffix: 'contact_page'
    })
</script>

<template>
  <div class="sc-contact-page">
    <PhotoPageHero
      class="sc-contact-photo-hero"
      :title="copy.title"
      :description="copy.intro"
      image="/images/shared/hero/contact-railway-viaduct.webp?v=20261203"
    />
    <div class="sc-contact-page-content">
      <section class="sc-contact-selection" aria-labelledby="contact-selection-title">
        <h2 id="contact-selection-title">{{ copy.selectionTitle }}</h2>
        <div class="sc-contact-selection-links">
          <a :href="selectorRoute(locale)" class="sc-contact-selection-link sc-contact-selection-link--primary">
            <strong>{{ copy.selector }}</strong>
            <span class="sc-contact-selection-arrow" aria-hidden="true">→</span>
            <span class="sc-contact-selection-note">{{ copy.selectorDetails }}</span>
          </a>
          <a href="#contact-inquiry" class="sc-contact-selection-link">
            <strong>{{ copy.engineer }}</strong>
            <span class="sc-contact-selection-arrow" aria-hidden="true">↓</span>
            <span class="sc-contact-selection-note">{{ copy.engineerDetails }}</span>
          </a>
          <a href="#local-support-map" class="sc-contact-selection-link">
            <strong>{{ copy.localSupport }}</strong>
            <span class="sc-contact-selection-arrow" aria-hidden="true">↓</span>
            <span class="sc-contact-selection-note">{{ copy.localSupportDetails }}</span>
          </a>
        </div>
      </section>

      <div class="sc-contact-wrapper">
        <div class="sc-info-card">
          <div class="sc-info-item">
            <div class="sc-icon">✉️</div>
            <div class="sc-info-content">
              <strong>{{ copy.email }}</strong>
              <a :href="'mailto:' + contactEmail" @click="trackEvent('email_click', { location: copy.eventSuffix })">{{ contactEmail }}</a>
            </div>
          </div>
          <div class="sc-info-item">
            <div class="sc-icon">📞</div>
            <div class="sc-info-content">
              <strong>{{ copy.phone }}</strong>
              <a :href="whatsappLink" target="_blank" rel="noopener" @click="trackEvent('whatsapp_click', { location: copy.eventSuffix })">{{ whatsappNumber }}</a>
            </div>
          </div>
          <div class="sc-info-item">
            <div class="sc-icon">🏢</div>
            <div class="sc-info-content">
              <strong>{{ copy.office }}</strong>
              <span>Shanghai, China</span>
            </div>
          </div>
        </div>

        <section id="contact-inquiry" class="sc-form-container" tabindex="-1" aria-labelledby="contact-inquiry-title">
          <h2 id="contact-inquiry-title">{{ copy.formTitle }}</h2>
          <ContactInquiryForm :product-name="copy.productName" :locale="props.locale" />
        </section>
      </div>

      <FactoryDelivery :locale="props.locale" />
      <GlobalSupportMap :locale="props.locale" />
    </div>
  </div>
</template>

<style scoped>
.sc-contact-photo-hero {
  --sc-photo-hero-position: center 22%;
  --sc-photo-hero-mobile-position: 58% 29%;
}
.sc-contact-page-content {
  width: min(calc(100% - clamp(2rem, 8vw, 6rem)), 1080px);
  margin-inline: auto;
  padding-block: clamp(1.4rem, 4vw, 2.6rem) clamp(3rem, 7vw, 5rem);
}
.sc-contact-selection { margin-bottom: clamp(1.45rem, 4vw, 2.65rem); }
.sc-contact-selection h2, #contact-inquiry-title {
  margin: 0 0 .8rem;
  color: var(--sc-dark);
  font-size: clamp(1.25rem, 3vw, 1.65rem);
  line-height: 1.2;
  font-weight: 780;
}
.sc-contact-selection-links {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .8rem;
}
.sc-contact-selection-link {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-content: start;
  gap: .22rem .75rem;
  padding: clamp(.8rem, 2.5vw, 1.2rem);
  border: 1px solid #dce4e9;
  border-radius: 8px;
  background: #eef2f4;
  color: var(--sc-dark);
  line-height: 1.4;
}
.sc-contact-selection-link strong { font-weight: 760; }
.sc-contact-selection-arrow { color: #a64225; font-weight: 760; }
.sc-contact-selection-note { grid-column: 1 / -1; font-size: .92rem; }
.sc-contact-selection-link:hover { background: #e4ebef; color: var(--sc-dark); }
.sc-contact-selection-link:hover strong { text-decoration: underline; text-underline-offset: .2em; }
.sc-contact-selection-link:focus-visible { outline: 2px solid #a64225; outline-offset: 3px; }
.sc-contact-selection-link--primary, .sc-contact-selection-link--primary .sc-contact-selection-arrow { color: #fff; }
.sc-contact-selection-link--primary { border-color: #a64225; background: #a64225; }
.sc-contact-selection-link--primary:hover { color: #fff; background: #88351d; }
.sc-contact-wrapper {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.05fr);
  gap: clamp(.85rem, 3vw, 1.65rem);
}
.sc-contact-wrapper > :is(.sc-info-card, .sc-form-container) {
  min-width: 0;
  width: 100%;
  padding: clamp(1rem, 3vw, 2rem);
}
.sc-info-content a { overflow-wrap: anywhere; }
#contact-inquiry { scroll-margin-top: clamp(4.5rem, 12vw, 9rem); }
@media (max-width: 720px) {
  .sc-contact-selection-links, .sc-contact-wrapper { grid-template-columns: minmax(0, 1fr); }
}
</style>
