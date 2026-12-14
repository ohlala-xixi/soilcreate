<script setup>
import { reactive, ref } from 'vue'
import { contactEmail, formspreeEndpoint, whatsappLink, whatsappNumber } from '../data/site.js'

const topics = [
  'OEM / Private-Label Partnership',
  'Project Quotation (FI / IPI / Sliding)',
  'RS-485 / Modbus Register Map & Integration',
  'Evaluation Sample Request'
]

const lineup = [
  {
    name: 'Sliding Inclinometer',
    model: 'SCIS-SI-01-A / B',
    application: 'Periodic borehole surveys',
    description: 'Use one portable Bluetooth probe to take manual readings across multiple accessible boreholes.',
    img: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
    alt: 'Portable SoilCreate sliding inclinometer with blue cable reel and probe',
    href: '/products/deformation-monitoring/sliding-inclinometer'
  },
  {
    name: 'Flexible Inclinometer',
    model: 'SCIS-FI-02',
    application: 'Horizontal settlement and tunnel convergence',
    description: 'Use a modular array to track 3D deformation along horizontal, curved, or vertical installations.',
    img: '/images/products/flexible-inclinometer/flexible-inclinometer-structure-folded.jpg',
    alt: 'SoilCreate flexible inclinometer with articulated segments folded for transport',
    href: '/products/deformation-monitoring/flexible-inclinometer'
  },
  {
    name: 'In-Place Inclinometer',
    model: 'SCIS-IPI-03',
    application: 'Automatic monitoring between site visits',
    description: 'Install a sensor chain in vertical casing to record movement at selected depths on a set schedule.',
    img: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
    alt: 'SoilCreate in-place inclinometer sensors assembled with orange cabling',
    href: '/products/deformation-monitoring/in-place-inclinometer'
  }
]

const form = reactive({
  name: '',
  company: '',
  email: '',
  country: '',
  interest: topics[0],
  product: '',
  message: ''
})

const submitting = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

async function handleSubmit() {
  if (submitting.value) return
  if (!form.name.trim() || !form.email.trim()) {
    errorMsg.value = 'Please enter your name and work email.'
    return
  }

  submitting.value = true
  errorMsg.value = ''
  const interest = form.interest
  const name = form.name.trim()
  const company = form.company.trim()
  const email = form.email.trim()

  try {
    const payload = {
      name,
      company,
      email,
      country: form.country.trim(),
      interest,
      product: form.product,
      message: form.message.trim(),
      page_source: '/lp/oem-odm-inclinometer',
      _subject: `[Monitoring Project / OEM Inquiry] ${company || name}`
    }
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error(`Submission failed. Please email ${contactEmail} directly.`)
    submitted.value = true
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'oem_landing_page',
          event_label: interest
        })
      }
    } catch {
      // A tracking error should not interrupt a successful inquiry.
    }
  } catch (err) {
    errorMsg.value = err.message || `Unable to submit right now. Please email ${contactEmail} directly.`
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="ed-root">
    <header class="ed-topbar">
      <div class="ed-wrap ed-topbar-inner">
        <a href="/" class="ed-brand">
          <img src="/images/logo/soilcreate-icon.png" alt="" width="22" height="25" />
          <span>Soil<strong>Create</strong></span>
        </a>
        <a href="#oem-inquiry" class="ed-top-cta">Request a quote <span aria-hidden="true">↓</span></a>
      </div>
    </header>

    <article class="ed-wrap">
      <header class="ed-hero">
        <div>
          <p class="ed-kicker">OEM &amp; ODM inclinometers</p>
          <h1>Inclinometers your team can sell, install and support</h1>
          <p class="ed-lead">
            Equip your next project or build your own product line. Work with SoilCreate to confirm
            the instrument, branding options and data integration before you place an order.
          </p>
          <div class="ed-actions">
            <a href="#oem-inquiry" class="ed-button">Request a quote <span aria-hidden="true">↓</span></a>
            <a href="#oem-products" class="ed-text-link">Compare three models <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <aside class="ed-quote-brief" aria-labelledby="oem-quote-brief">
          <h2 id="oem-quote-brief">What to send for a quote</h2>
          <dl>
            <div><dt>Distributors</dt><dd>Models, quantities and branding needs</dd></div>
            <div><dt>Monitoring contractors</dt><dd>Layout, depth and reading frequency</dd></div>
            <div><dt>System integrators</dt><dd>Logger model and data requirements</dd></div>
          </dl>
          <p>Include the destination and required arrival date if you have them.</p>
        </aside>
      </header>

      <section id="oem-products" class="ed-section" aria-labelledby="oem-products-title">
        <h2 id="oem-products-title">Choose by how you need to measure</h2>
        <ul class="ed-lineup-grid">
          <li v-for="item in lineup" :key="item.model" class="ed-prod">
            <a :href="item.href" class="ed-prod-link" :aria-label="`View ${item.name} specifications`">
              <div class="ed-prod-img">
                <img :src="item.img" :alt="item.alt" loading="lazy" decoding="async" />
              </div>
              <div class="ed-prod-body">
                <p class="ed-model">{{ item.model }}</p>
                <h3>{{ item.name }}</h3>
                <p class="ed-application">{{ item.application }}</p>
                <p class="ed-description">{{ item.description }}</p>
                <span class="ed-text-link">View specifications <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </li>
        </ul>
      </section>

      <section class="ed-section ed-checks" aria-labelledby="oem-checks-title">
        <h2 id="oem-checks-title">What to confirm before you order</h2>
        <div class="ed-check-grid">
          <section>
            <h3>Can I support it under my own brand?</h3>
            <p>Review private-label and neutral-logo options, English manuals, spare parts and availability for the configuration you plan to sell.</p>
            <a href="#oem-inquiry" class="ed-text-link" @click="form.interest = topics[0]">Discuss branding options <span aria-hidden="true">→</span></a>
          </section>
          <section>
            <h3>Will it work with our existing logger?</h3>
            <p>For compatible instruments, review the RS-485 protocol or Modbus RTU register map. Confirm how your logger will decode, store and export readings.</p>
            <a href="/downloads/#communication-protocols" class="ed-text-link">View protocol documents <span aria-hidden="true">→</span></a>
          </section>
          <section>
            <h3>How can I verify it before installation?</h3>
            <p>Agree on which calibration documents to review and what to check on an evaluation unit before specifying the instrument for a project.</p>
            <a href="#oem-inquiry" class="ed-text-link" @click="form.interest = topics[3]">Ask about an evaluation sample <span aria-hidden="true">→</span></a>
          </section>
        </div>
      </section>

      <section id="oem-inquiry" class="ed-inquiry" aria-labelledby="ed-inquiry-title">
        <div class="ed-inquiry-head">
          <h2 id="ed-inquiry-title">Request a quote or evaluation sample</h2>
          <p>Share what you know so far. We can help narrow down the instrument, accessories and documentation for your application.</p>
          <div class="ed-contacts">
            <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
            <a :href="whatsappLink" target="_blank" rel="noopener noreferrer">WhatsApp {{ whatsappNumber }}</a>
          </div>
        </div>

        <div v-if="submitted" class="ed-success" role="status">
          <strong>Inquiry received.</strong>
          <p>Thank you, {{ form.name }}. We will reply to <strong>{{ form.email }}</strong>.</p>
          <button type="button" class="ed-text-link" @click="submitted = false">Send another message</button>
        </div>

        <form v-else class="ed-form" @submit.prevent="handleSubmit">
          <div class="ed-form-grid">
            <label>Name *<input v-model="form.name" type="text" autocomplete="name" required /></label>
            <label>Work email *<input v-model="form.email" type="email" autocomplete="email" required /></label>
            <label>Company<input v-model="form.company" type="text" autocomplete="organization" /></label>
            <label>Destination country<input v-model="form.country" type="text" /></label>
            <label>What do you need?
              <select v-model="form.interest">
                <option v-for="topic in topics" :key="topic">{{ topic }}</option>
              </select>
            </label>
            <label>Instrument
              <select v-model="form.product">
                <option value="">Not sure yet</option>
                <option v-for="item in lineup" :key="item.model" :value="item.model">{{ item.name }}</option>
              </select>
            </label>
          </div>
          <label>Order or project details
            <textarea v-model="form.message" rows="3" placeholder="Quantity, required arrival date, branding, borehole depth or logger model" />
          </label>
          <p v-if="errorMsg" class="ed-error" role="alert">{{ errorMsg }}</p>
          <button type="submit" class="ed-button ed-submit" :disabled="submitting">
            {{ submitting ? 'Sending…' : 'Send inquiry' }}
          </button>
        </form>
      </section>
    </article>
  </div>
</template>

<style scoped>
.ed-root {
  --ed-ink: #243139;
  --ed-muted: #495b66;
  --ed-accent: #a44524;
  --ed-soft: #f4f6f7;
  --ed-border: #dbe2e6;
  background: #fff;
  color: var(--ed-ink);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.55;
  padding-bottom: 4rem;
}
.ed-wrap { width: min(calc(100% - 2.5rem), 1080px); margin-inline: auto; }
.ed-root h1, .ed-root h2, .ed-root h3, .ed-root p { margin: 0; }
.ed-root h2 { font-size: clamp(1.45rem, 2.75vw, 2rem); line-height: 1.18; letter-spacing: -0.025em; }
.ed-root h3 { font-size: 1.12rem; line-height: 1.3; }

.ed-topbar { padding: 0.8rem 0; border-bottom: 1px solid var(--ed-border); }
.ed-topbar-inner, .ed-brand, .ed-actions { display: flex; align-items: center; }
.ed-topbar-inner { justify-content: space-between; gap: 1rem; }
.ed-brand { gap: 0.5rem; font-size: 1.1rem; font-weight: 750; color: var(--ed-ink); text-decoration: none; }
.ed-brand strong { color: var(--ed-accent); }
.ed-top-cta, .ed-text-link { color: var(--ed-accent); font-weight: 650; text-decoration: underline; text-underline-offset: .2em; }
.ed-top-cta { padding: 0.55rem 0; white-space: nowrap; }

.ed-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.55fr);
  align-items: center;
  gap: clamp(1.5rem, 5vw, 4rem);
  padding-block: clamp(2.25rem, 6vw, 4.6rem);
}
.ed-kicker, .ed-model { font-size: 0.8rem; letter-spacing: 0.055em; color: var(--ed-accent); font-weight: 700; }
.ed-hero h1 { margin-top: 0.6rem; font-size: clamp(2.2rem, 4.7vw, 3.7rem); letter-spacing: -0.048em; line-height: 1.05; }
.ed-hero .ed-lead { margin-top: 1rem; color: var(--ed-muted); font-size: 1.06rem; max-width: 53ch; }
.ed-actions { flex-wrap: wrap; gap: 0.7rem 1.3rem; margin-top: 1.4rem; }
.ed-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.55rem 1rem;
  border: 0;
  border-radius: 5px;
  background: var(--ed-accent);
  color: #fff;
  font: inherit;
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;
}
.ed-button:hover { background: #813719; color: #fff; }
.ed-button:disabled { opacity: 0.65; cursor: wait; }

.ed-quote-brief {
  padding: 1.25rem 1.35rem;
  border-top: 3px solid #e48a61;
  border-radius: 5px;
  background: var(--ed-ink);
  color: #fff;
}
.ed-quote-brief h2 { font-size: 1.2rem; color: #fff; letter-spacing: -0.01em; }
.ed-quote-brief dl { margin: 0.85rem 0; }
.ed-quote-brief dl div { padding: 0.55rem 0; border-bottom: 1px solid #50616b; }
.ed-quote-brief dt { font-size: 0.84rem; font-weight: 700; color: #fff; }
.ed-quote-brief dd, .ed-quote-brief p { margin: 0; color: #e1e8eb; font-size: 0.86rem; }

.ed-section { margin-bottom: clamp(2.25rem, 5vw, 3.9rem); scroll-margin-top: 1.25rem; }
.ed-lineup-grid, .ed-check-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.2rem;
}
.ed-lineup-grid { list-style: none; padding: 0; margin-bottom: 0; }
.ed-prod { border: 1px solid var(--ed-border); border-radius: 7px; }
.ed-prod-link { display: flex; flex-direction: column; height: 100%; color: var(--ed-ink); text-decoration: none; }
.ed-prod-link:hover { box-shadow: 0 6px 20px #24313914; }
.ed-prod-img {
  position: relative;
  aspect-ratio: 1.78;
  background: #fff;
  border-radius: 7px 7px 0 0;
  border-bottom: 1px solid var(--ed-border);
}
.ed-prod-img img {
  position: absolute;
  inset: 0.8rem;
  width: calc(100% - 1.6rem);
  height: calc(100% - 1.6rem);
  object-fit: contain;
}
.ed-prod-body { display: flex; flex-direction: column; align-items: start; flex: 1; gap: 0.35rem; padding: 1rem; }
.ed-model { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; }
.ed-application { color: var(--ed-ink); font-size: 0.88rem; font-weight: 650; }
.ed-description, .ed-check-grid p, .ed-inquiry-head p { color: var(--ed-muted); }
.ed-description, .ed-check-grid p { font-size: 0.92rem; }
.ed-prod-body .ed-text-link { margin-top: auto; padding-top: 0.5rem; font-size: 0.88rem; }

.ed-checks { padding-top: 1.45rem; border-top: 1px solid var(--ed-border); }
.ed-check-grid section { padding-top: 0.75rem; border-top: 2px solid var(--ed-border); }
.ed-check-grid p { margin-top: 0.4rem; }
.ed-check-grid a { display: inline-block; margin-top: 0.6rem; font-size: 0.9rem; }

.ed-inquiry {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: start;
  gap: 1.6rem 2rem;
  padding: clamp(1.15rem, 4vw, 2.3rem);
  background: var(--ed-soft);
  border: 1px solid var(--ed-border);
  border-radius: 7px;
  scroll-margin-top: 1.25rem;
}
.ed-inquiry-head p { margin-top: 0.65rem; font-size: 0.94rem; }
.ed-contacts { display: grid; gap: 0.35rem; margin-top: 1.05rem; font-size: 0.9rem; }
.ed-contacts a { color: var(--ed-accent); text-underline-offset: 0.18em; }
.ed-form, .ed-form-grid { display: grid; gap: 0.8rem; }
.ed-form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ed-form label { display: grid; gap: 0.25rem; font-size: 0.85rem; font-weight: 650; }
.ed-form input, .ed-form select, .ed-form textarea {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  min-width: 0;
  padding: 0.55rem 0.62rem;
  border: 1px solid #a9b5bc;
  border-radius: 4px;
  background: #fff;
  color: var(--ed-ink);
  font: inherit;
  font-size: 1rem;
  font-weight: 400;
}
.ed-form textarea { resize: vertical; }
.ed-submit { justify-self: start; }
.ed-error { color: #a02a1b; font-size: 0.9rem; }
.ed-success { padding: 1rem; border: 1px solid #a6c8b4; background: #f5faf7; border-radius: 5px; }
.ed-success p { margin-top: 0.4rem; }
.ed-success button { margin-top: 0.7rem; padding: 0; background: none; border: 0; cursor: pointer; font: inherit; }
.ed-root :is(a, button, input, select, textarea):focus-visible { outline: 2px solid var(--ed-accent); outline-offset: 3px; }

@media (max-width: 800px) {
  .ed-hero, .ed-inquiry { grid-template-columns: 1fr; }
  .ed-lineup-grid, .ed-check-grid { grid-template-columns: 1fr; }
  .ed-prod-link { display: grid; grid-template-columns: minmax(6.5rem, 0.55fr) minmax(0, 1fr); }
  .ed-prod-img { aspect-ratio: auto; min-height: 9rem; border-radius: 7px 0 0 7px; border-bottom: 0; border-right: 1px solid var(--ed-border); }
}
@media (max-width: 470px) {
  .ed-wrap { width: calc(100% - 1.75rem); }
  .ed-form-grid, .ed-prod-link { grid-template-columns: 1fr; }
  .ed-prod-img { aspect-ratio: 2.15; border-radius: 7px 7px 0 0; border-right: 0; border-bottom: 1px solid var(--ed-border); }
}
</style>
