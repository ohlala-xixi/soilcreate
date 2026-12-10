<script setup>
import { reactive, ref } from 'vue'
import { contactEmail, formspreeEndpoint, whatsappLink, whatsappNumber } from '../data/site.js'

const form = reactive({
  name: '',
  company: '',
  email: '',
  country: '',
  interest: 'OEM / Project Quotation',
  message: ''
})

const submitting = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const questions = [
  { label: 'DATA ACCESS', text: 'Can you access your raw data?' },
  { label: 'PERFORMANCE', text: 'How is performance verified?' },
  { label: 'FACTORY SUPPORT', text: 'Can you work directly with the manufacturer?' }
]

const lineup = [
  {
    name: 'Bluetooth Sliding',
    img: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
    alt: 'SCIS-SI-01 Bluetooth Sliding Inclinometer',
    href: '/products/high-precision-sliding-inclinometer'
  },
  {
    name: '3D Flexible Array',
    img: '/images/products/flexible-inclinometer/flexible-inclinometer-structure-folded.jpg',
    alt: 'SCIS-FI-02 3D Flexible Inclinometer Array',
    href: '/products/flexible-inclinometer'
  },
  {
    name: 'In-Place Inclinometer',
    img: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
    alt: 'SCIS-IPI-03 In-Place Inclinometer',
    href: '/products/in-place-inclinometer'
  },
  {
    name: '5G Automatic',
    img: '/images/products/sliding-inclinometer/sliding-auto-mode-system.jpg',
    alt: '5G Automatic Inclinometer Monitoring System',
    href: '/products/high-precision-sliding-inclinometer'
  }
]

async function handleSubmit() {
  if (!form.name.trim() || !form.email.trim()) {
    errorMsg.value = 'Please enter your name and work email.'
    return
  }
  submitting.value = true
  errorMsg.value = ''
  try {
    const payload = {
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      country: form.country.trim(),
      interest: form.interest,
      message: form.message.trim(),
      page_source: '/lp/oem-odm-inclinometer',
      _subject: `[Monitoring Project / OEM Inquiry] ${form.company.trim() || form.name.trim()}`
    }
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error('Submission failed. Please email sales@soilcreate.com directly.')
    submitted.value = true
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'oem_landing_page',
          event_label: form.interest
        })
      }
    } catch {
      // 忽略统计异常
    }
  } catch (err) {
    errorMsg.value = err.message || 'Unable to submit right now. Please email sales@soilcreate.com directly.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="ed-root">
    <!-- 极简顶栏 -->
    <header class="ed-topbar">
      <div class="ed-wrap ed-topbar-inner">
        <a href="/" class="ed-brand" aria-label="SoilCreate">
          <img src="/images/logo/soilcreate-icon.png" alt="SoilCreate" width="24" height="24" />
          <span>Soil<strong>Create</strong></span>
        </a>
        <div class="ed-topbar-right">
          <a :href="`mailto:${contactEmail}`" class="ed-top-link">{{ contactEmail }}</a>
          <a href="#oem-inquiry" class="ed-top-cta">Discuss Project ↓</a>
        </div>
      </div>
    </header>

    <article class="ed-wrap ed-sheet">
      <!-- 顶部主标 -->
      <div class="ed-hero">
        <p class="ed-eyebrow">INCLINOMETERS &amp; DATA LOGGERS</p>
        <h1>Before your next<br />inclinometer project...</h1>
      </div>

      <!-- 深炭灰三栏灵魂提问条 -->
      <div class="ed-q-bar">
        <div v-for="q in questions" :key="q.label" class="ed-q-cell">
          <span class="ed-q-label">{{ q.label }}</span>
          <p class="ed-q-text">{{ q.text }}</p>
        </div>
      </div>

      <!-- 品牌回应主标 -->
      <h2 class="ed-answer-head">
        <span class="ed-accent">SoilCreate.</span> Clear answers for your project.
      </h2>

      <!-- 01 / 02 / 03 编辑排版回答 -->
      <div class="ed-list">
        <section class="ed-row">
          <span class="ed-num">01</span>
          <div class="ed-row-body">
            <h3>Open protocols. Accessible data.</h3>
            <p>
              Documented RS-485 / Modbus RTU, raw data access and integration with your own monitoring platform.
            </p>
            <div class="ed-subnote">
              <span>Matching logger options*: private APN · ≥16 GB local storage · offline buffering and resumed uploads.</span>
              <a href="https://github.com/ohlala-xixi/soilcreate-controller" target="_blank" rel="noopener noreferrer" class="ed-inline-link">
                Open Modbus Docs ↗
              </a>
            </div>
          </div>
        </section>

        <section class="ed-row">
          <span class="ed-num">02</span>
          <div class="ed-row-body">
            <h3>Clear specifications. Practical verification.</h3>
            <div class="ed-metrics">
              <div class="ed-metric">
                <div class="ed-metric-val">±1.5 mm / 30 m</div>
                <div class="ed-metric-cap">SCIS-SI-01-A · Grade A sliding</div>
                <div class="ed-metric-sub">System accuracy: within this limit</div>
              </div>
              <div class="ed-metric">
                <div class="ed-metric-val">±0.3 mm / 30 m</div>
                <div class="ed-metric-cap">SCIS-FI-02 · Flexible array</div>
                <div class="ed-metric-sub">System stability: better than this value</div>
              </div>
            </div>
            <p class="ed-metric-foot">Model-specific performance, factory calibration and field comparison records.</p>
          </div>
        </section>

        <section class="ed-row">
          <span class="ed-num">03</span>
          <div class="ed-row-body">
            <h3>Direct factory support. Solutions tailored to you.</h3>
            <p>
              Instrument selection, data logger integration, OEM / private-label options and custom configurations based on your monitoring requirements.
            </p>
          </div>
        </section>
      </div>

      <!-- 四大产品白底全家福 -->
      <section class="ed-lineup" aria-label="Product lineup">
        <p class="ed-lineup-eyebrow">INSTRUMENTS → DATA LOGGERS → CUSTOM MONITORING SOLUTIONS</p>
        <div class="ed-lineup-grid">
          <a
            v-for="item in lineup"
            :key="item.name"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="ed-prod"
          >
            <div class="ed-prod-img">
              <img :src="item.img" :alt="item.alt" loading="lazy" />
            </div>
            <span>{{ item.name }}</span>
          </a>
        </div>
      </section>

      <!-- 底部深色 CTA 条（带橙色左竖条） -->
      <div class="ed-cta-bar">
        <div class="ed-cta-copy">
          <h2>Let’s discuss your next monitoring project.</h2>
          <div class="ed-cta-contacts">
            <a href="/" target="_blank" rel="noopener noreferrer" class="ed-cta-domain">soilcreate.com</a>
            <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
            <a :href="whatsappLink" target="_blank" rel="noopener noreferrer">WhatsApp {{ whatsappNumber }}</a>
          </div>
        </div>
        <a href="#oem-inquiry" class="ed-cta-btn">Request Specs &amp; Quote ↓</a>
      </div>

      <p class="ed-footnote">
        Specifications are model- and configuration-specific. *Logger features depend on the selected configuration.
      </p>

      <!-- 极简内联询盘表单 -->
      <section id="oem-inquiry" class="ed-inquiry" aria-labelledby="ed-inquiry-title">
        <div class="ed-inquiry-head">
          <h3 id="ed-inquiry-title">Request Specifications, Modbus Register Map, or Sample Pricing</h3>
          <p>Our engineering team responds within 1 business day.</p>
        </div>

        <div v-if="submitted" class="ed-success">
          <strong>Inquiry received.</strong>
          <p>Thank you, {{ form.name }}. We will reply to <strong>{{ form.email }}</strong> shortly.</p>
          <button type="button" class="ed-btn-reset" @click="submitted = false">Send another message</button>
        </div>

        <form v-else class="ed-form" @submit.prevent="handleSubmit">
          <div class="ed-form-grid">
            <label>Name *<input v-model="form.name" type="text" required placeholder="Your name" /></label>
            <label>Work Email *<input v-model="form.email" type="email" required placeholder="name@company.com" /></label>
            <label>Company<input v-model="form.company" type="text" placeholder="Company or organization" /></label>
            <label>Country<input v-model="form.country" type="text" placeholder="Project country" /></label>
          </div>
          <label>Topic
            <select v-model="form.interest">
              <option>OEM / Private-Label Partnership</option>
              <option>Project Quotation (FI / IPI / Sliding)</option>
              <option>RS-485 / Modbus Register Map &amp; Integration</option>
              <option>Evaluation Sample Request</option>
            </select>
          </label>
          <label>Project / Integration Notes
            <textarea v-model="form.message" rows="3" placeholder="Borehole depth, target datalogger, or custom configuration needs..." />
          </label>
          <p v-if="errorMsg" class="ed-error" role="alert">{{ errorMsg }}</p>
          <div class="ed-form-foot">
            <button type="submit" class="ed-submit" :disabled="submitting">
              {{ submitting ? 'Sending...' : 'Send Inquiry →' }}
            </button>
          </div>
        </form>
      </section>
    </article>
  </div>
</template>

<style scoped>
.ed-root {
  background: #ffffff;
  color: #243038;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.55;
  padding-bottom: 4rem;
}
.ed-wrap {
  width: min(calc(100% - 2rem), 860px);
  margin-inline: auto;
}

.ed-topbar {
  border-bottom: 1px solid #eceff1;
  padding: 0.7rem 0;
  background: #fff;
}
.ed-topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.ed-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1.12rem;
  font-weight: 700;
  color: #243038;
  text-decoration: none;
}
.ed-brand strong { color: #c45229; font-weight: 800; }
.ed-topbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.86rem;
}
.ed-top-link { color: #5c6b75; text-decoration: none; }
.ed-top-link:hover { color: #243038; text-decoration: underline; }
.ed-top-cta {
  padding: 0.36rem 0.78rem;
  border-radius: 4px;
  background: #263238;
  color: #fff;
  font-weight: 600;
  text-decoration: none;
}
.ed-top-cta:hover { background: #c45229; }

.ed-sheet { padding-top: clamp(2rem, 4.5vw, 3.2rem); }

.ed-hero { margin-bottom: 1.65rem; }
.ed-eyebrow {
  margin: 0 0 0.55rem;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #c45229;
  text-transform: uppercase;
}
.ed-hero h1 {
  margin: 0;
  font-size: clamp(2rem, 4.4vw, 2.95rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
  font-weight: 700;
  color: #233038;
}

/* 深炭灰三栏提问条 */
.ed-q-bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  background: #263238;
  color: #fff;
  margin-bottom: 2.1rem;
}
.ed-q-cell {
  padding: 1.25rem 1.35rem;
  border-right: 1px solid rgba(255, 255, 255, 0.14);
}
.ed-q-cell:last-child { border-right: none; }
.ed-q-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #d9825b;
  margin-bottom: 0.45rem;
}
.ed-q-text {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.4;
  color: #eef3f5;
  font-weight: 450;
}

.ed-answer-head {
  margin: 0 0 1.4rem;
  font-size: clamp(1.35rem, 2.6vw, 1.68rem);
  font-weight: 600;
  color: #243038;
  letter-spacing: -0.015em;
}
.ed-accent { color: #c45229; font-weight: 700; }

/* 01 / 02 / 03 编号内容区 */
.ed-list { border-top: 1px solid #e6ebee; }
.ed-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 0.75rem;
  padding: 1.35rem 0;
  border-bottom: 1px solid #e6ebee;
  align-items: start;
}
.ed-num {
  font-size: 0.95rem;
  font-weight: 700;
  color: #c45229;
  padding-top: 0.16rem;
  font-variant-numeric: tabular-nums;
}
.ed-row-body h3 {
  margin: 0 0 0.45rem;
  font-size: 1.12rem;
  font-weight: 700;
  color: #1f2b33;
}
.ed-row-body p {
  margin: 0;
  font-size: 0.94rem;
  color: #4f5f69;
  line-height: 1.6;
}
.ed-subnote {
  margin-top: 0.8rem;
  padding-left: 0.85rem;
  border-left: 2px solid #9aa8b0;
  font-size: 0.85rem;
  color: #5c6c76;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.9rem;
  align-items: baseline;
}
.ed-inline-link {
  color: #c45229;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
}
.ed-inline-link:hover { text-decoration: underline; }

.ed-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0.75rem 0 0.85rem;
}
.ed-metric-val {
  font-size: clamp(1.45rem, 2.8vw, 1.85rem);
  font-weight: 650;
  color: #233038;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.ed-metric-cap {
  margin-top: 0.3rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #4c5c66;
}
.ed-metric-sub {
  font-size: 0.8rem;
  color: #6c7b85;
}
.ed-metric-foot {
  font-size: 0.88rem !important;
  color: #52626c !important;
}

/* 产品全家福 */
.ed-lineup { margin: 2.2rem 0 1.8rem; }
.ed-lineup-eyebrow {
  margin: 0 0 1.1rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  color: #6b7982;
  text-transform: uppercase;
}
.ed-lineup-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}
.ed-prod {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  text-decoration: none;
  color: #4b5a64;
  font-size: 0.84rem;
  font-weight: 550;
  gap: 0.55rem;
  padding: 0.5rem;
  border-radius: 6px;
  transition: background 0.15s ease, color 0.15s ease;
}
.ed-prod:hover { background: #f7f9fa; color: #c45229; }
.ed-prod-img {
  width: 100%;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}
.ed-prod-img img {
  max-width: 100%;
  max-height: 104px;
  object-fit: contain;
  display: block;
}

/* 底部深色 CTA 条 */
.ed-cta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 1.5rem;
  flex-wrap: wrap;
  background: #263238;
  border-left: 4px solid #c45229;
  padding: 1.35rem 1.6rem;
  color: #fff;
}
.ed-cta-copy h2 {
  margin: 0 0 0.55rem;
  font-size: clamp(1.18rem, 2.2vw, 1.42rem);
  font-weight: 600;
  color: #fff;
}
.ed-cta-contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1.2rem;
  font-size: 0.88rem;
}
.ed-cta-contacts a { color: #d9e2e7; text-decoration: none; }
.ed-cta-contacts a:hover { text-decoration: underline; }
.ed-cta-contacts a.ed-cta-domain { color: #e2865d; font-weight: 650; }
.ed-cta-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.62rem 1.1rem;
  border-radius: 4px;
  background: #c45229;
  color: #fff;
  font-size: 0.88rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
}
.ed-cta-btn:hover { background: #a8421e; }

.ed-footnote {
  margin: 0.75rem 0 0;
  font-size: 0.76rem;
  color: #7c8a93;
}

/* 极简内联询盘表单 */
.ed-inquiry {
  margin-top: 2.4rem;
  padding-top: 2rem;
  border-top: 1px solid #e6ebee;
  scroll-margin-top: 2rem;
}
.ed-inquiry-head h3 {
  margin: 0 0 0.3rem;
  font-size: 1.18rem;
  font-weight: 700;
  color: #1f2b33;
}
.ed-inquiry-head p {
  margin: 0 0 1.2rem;
  font-size: 0.88rem;
  color: #60707a;
}
.ed-form { display: grid; gap: 0.85rem; }
.ed-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}
.ed-form label {
  display: grid;
  gap: 0.28rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: #34434d;
}
.ed-form input, .ed-form select, .ed-form textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.58rem 0.72rem;
  border: 1px solid #cfd8dd;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #1f2b33;
  background: #fff;
  font-family: inherit;
}
.ed-form input:focus, .ed-form select:focus, .ed-form textarea:focus {
  outline: 2px solid #c45229;
  outline-offset: 1px;
  border-color: #c45229;
}
.ed-form-foot { display: flex; justify-content: flex-start; }
.ed-submit {
  padding: 0.68rem 1.45rem;
  border: none;
  border-radius: 4px;
  background: #263238;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 650;
  cursor: pointer;
}
.ed-submit:hover:not(:disabled) { background: #c45229; }
.ed-submit:disabled { opacity: 0.6; cursor: not-allowed; }
.ed-error { margin: 0; color: #b42318; font-size: 0.85rem; font-weight: 600; }
.ed-success {
  padding: 1.25rem;
  border: 1px solid #cde5d8;
  background: #f4fbf7;
  border-radius: 6px;
}
.ed-success strong { color: #146c47; }
.ed-success p { margin: 0.35rem 0 0.85rem; font-size: 0.9rem; color: #364943; }
.ed-btn-reset {
  padding: 0.45rem 0.9rem;
  border: 1px solid #b5c5be;
  background: #fff;
  border-radius: 4px;
  font-size: 0.84rem;
  cursor: pointer;
}

@media (max-width: 720px) {
  .ed-q-bar { grid-template-columns: 1fr; }
  .ed-q-cell { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, 0.14); }
  .ed-q-cell:last-child { border-bottom: none; }
  .ed-metrics, .ed-form-grid { grid-template-columns: 1fr; }
  .ed-lineup-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ed-top-link { display: none; }
}
</style>
