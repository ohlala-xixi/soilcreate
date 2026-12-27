<script setup>
import { computed, nextTick, ref } from 'vue'
import { choices, models, productRoute, selectionGroups, selectInclinometer, verticalGeometries } from '../data/inclinometerSelection.js'
import { selectionCopy } from '../data/inclinometerSelectionCopy.js'
import { inclinometerResolution } from '../data/inclinometerSpecifications.js'
import { inclinometerBrochure, inclinometerSelectionGuide } from '../data/resources.js'
import ContactInquiryForm from './ContactInquiryForm.vue'
import LocalizedArrivalDate from './LocalizedArrivalDate.vue'

const props = defineProps({ locale: { type: String, default: 'en' } })
const copy = computed(() => selectionCopy[props.locale] || selectionCopy.en)
const guide = computed(() => props.locale === 'es' ? inclinometerSelectionGuide.es : inclinometerSelectionGuide.en)
const quickFields = ['project', 'geometry', 'data']
const answers = ref({})
const showVerticalDepth = computed(() => verticalGeometries.includes(answers.value.geometry) || answers.value.data === 'manual')
const formattedResolution = computed(() => new Intl.NumberFormat(props.locale === 'es' ? 'es' : 'en', { maximumFractionDigits: 3 }))
const formatResolution = value => `${formattedResolution.value.format(value)} mm/m`
const instrumentImages = {
  sliding: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
  ipi: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
  flexible: '/images/products/flexible-inclinometer/flexible-inclinometer.jpg'
}
const result = computed(() => selectInclinometer(answers.value))
const instruments = computed(() => Object.entries(models).map(([key, model]) => ({
  ...model,
  ...copy.value.models[key],
  key,
  href: productRoute(model.id, props.locale),
  image: instrumentImages[key],
  preview: copy.value.preview[key]
})))
const recommendation = computed(() => instruments.value
  .filter(item => result.value.options.includes(item.key))
  .map(item => {
    const variants = result.value.variants[item.key].map(({ key, code }) => ({
      code,
      label: copy.value.variantNames[key],
      resolution: formatResolution(inclinometerResolution[key] ?? inclinometerResolution.automatedStandard)
    }))
    return { ...item, variants, code: variants.map(({ code }) => code).join(' / ') }
  }))
const isComparing = computed(() => result.value.state === 'start')
const displayedInstruments = computed(() => isComparing.value ? instruments.value : recommendation.value)
const enquiryOpen = ref(false)
const enquiryHeading = ref(null)
const resultHeading = ref(null)

const enquiry = computed(() => {
  const text = copy.value
  const fields = [
    ...Object.keys(choices).map(key => [text.labels[key], text.values[answers.value[key]]]),
    [text.depth, answers.value.depth?.trim()],
    [text.casing, answers.value.casing?.trim()],
    [text.details, answers.value.details?.trim()],
    [text.date, answers.value.arrivalDate]
  ].filter(([, value]) => value)
  if (!fields.length) return { product: text.noAnswer, brief: null }

  const products = recommendation.value
  const productLabel = products.length === 1 ? text.suggestedProduct : text.comparisonProducts
  const names = products.map(({ name, code }) => `${name} (${code})`)
  const productLine = names.length ? `${productLabel}: ${names.join(', ')}` : text.reviewNeeded
  return {
    product: names.length === 1 ? names[0] : text.noAnswer,
    brief: {
      title: text.brief,
      fields,
      products,
      productLabel,
      reviewNeeded: text.reviewNeeded,
      message: [text.brief, productLine, ...fields.map(([label, value]) => `${label}: ${value}`)].join('\n')
    }
  }
})
const hasAnswer = computed(() => Boolean(enquiry.value.brief))

async function prepareEnquiry() {
  enquiryOpen.value = true
  await nextTick()
  enquiryHeading.value?.focus()
}

async function reset() {
  answers.value = {}
  await nextTick()
  document.getElementById('selector-project')?.focus()
}
</script>

<template>
  <div class="sc-container selector-page">
    <a :href="locale === 'es' ? '/es/products/' : '/products/'" class="selector-back">
      <span aria-hidden="true">←</span> {{ locale === 'es' ? 'Productos' : 'Products' }}
    </a>

    <header class="selector-header">
      <h1 id="selector-title">{{ copy.title }}</h1>
      <p>{{ copy.intro }}</p>
      <div class="selector-downloads">
        <a class="selector-guide-download" :href="inclinometerSelectionGuide.href" :download="inclinometerSelectionGuide.filename" type="application/pdf">{{ guide.download }}</a>
        <a class="selector-guide-download" :href="inclinometerBrochure.href" :download="inclinometerBrochure.filename" type="application/pdf">{{ inclinometerBrochure[locale].download }}</a>
      </div>
    </header>

    <form class="selector-controls" aria-labelledby="selector-title" @submit.prevent>
      <fieldset class="selector-quick">
        <legend class="selector-sr-only">{{ copy.groups.site }}</legend>
        <div class="selector-fields selector-fields--quick" :class="{ 'selector-fields--depth': showVerticalDepth }">
          <div v-for="field in quickFields" :key="field" class="selector-field">
            <label :for="'selector-' + field">{{ copy.labels[field] }}</label>
            <div class="selector-select">
              <select :id="'selector-' + field" v-model="answers[field]">
                <option :value="undefined">{{ copy.select }}</option>
                <option v-for="value in choices[field]" :key="value" :value="value">{{ copy.values[value] }}</option>
              </select>
            </div>
          </div>
          <label v-if="showVerticalDepth" class="selector-field">
            <span>{{ copy.verticalDepth }}</span>
            <input v-model="answers.depth" type="text" :placeholder="copy.depthPlaceholder" maxlength="80">
          </label>
        </div>
      </fieldset>
      <details class="selector-advanced">
        <summary>
          <span>{{ copy.advanced }} <small>{{ copy.optional }}</small></span>
          <span class="selector-advanced-toggle">
            <span class="selector-advanced-expand">{{ copy.expand }}</span>
            <span class="selector-advanced-collapse">{{ copy.collapse }}</span>
          </span>
        </summary>
        <div class="selector-advanced-body">
          <fieldset v-for="group in selectionGroups" :key="group">
            <legend>{{ copy.groups[group] }}</legend>
            <div class="selector-fields">
              <div v-for="field in copy.sections[group]" :key="field" class="selector-field">
                <label :for="'selector-' + field">{{ copy.labels[field] }}</label>
                <div class="selector-select">
                  <select :id="'selector-' + field" v-model="answers[field]">
                    <option :value="undefined">{{ copy.select }}</option>
                    <option v-for="value in choices[field]" :key="value" :value="value">{{ copy.values[value] }}</option>
                  </select>
                </div>
              </div>
              <template v-if="group === 'site'">
                <label v-if="!showVerticalDepth">
                  <span>{{ copy.depth }}</span>
                  <input v-model="answers.depth" type="text" :placeholder="copy.depthPlaceholder" maxlength="80">
                </label>
                <label>
                  <span>{{ copy.casing }}</span>
                  <input v-model="answers.casing" type="text" :placeholder="copy.casingPlaceholder" maxlength="80">
                </label>
              </template>
              <label v-if="group === 'instrument'">
                <span>{{ copy.details }}</span>
                <input v-model="answers.details" type="text" :placeholder="copy.detailsPlaceholder" maxlength="400">
              </label>
              <LocalizedArrivalDate
                v-if="group === 'delivery'"
                :key="locale"
                v-model="answers.arrivalDate"
                id="selector-arrival-date"
                :label="copy.date"
                :locale="locale"
              />
            </div>
          </fieldset>
        </div>
      </details>
      <div v-if="hasAnswer" class="selector-control-actions">
        <button v-if="result.state !== 'start'" type="button" class="selector-jump" @click="resultHeading?.focus()">
          {{ copy.seeResult }} <span aria-hidden="true">↓</span>
        </button>
        <button class="selector-clear" type="button" @click="reset">{{ copy.reset }}</button>
      </div>
    </form>

    <section class="selector-results" aria-labelledby="selector-result-heading">
      <div class="selector-result-head">
        <h2 id="selector-result-heading" ref="resultHeading" tabindex="-1" aria-live="polite">{{ copy[result.state] }}</h2>
        <p v-if="result.state === 'conflict'">{{ copy.conflictNote }}</p>
        <p v-if="result.state !== 'start' && copy.projectNotes[answers.project]">{{ copy.projectNotes[answers.project] }}</p>
      </div>
      <div
        v-if="displayedInstruments.length"
        class="selector-gallery"
        :class="{ 'selector-gallery--single': displayedInstruments.length === 1 }"
      >
        <article v-for="item in displayedInstruments" :key="item.id" class="selector-instrument">
          <div class="selector-photo">
            <img :src="item.image" :alt="item.name" width="286" height="180" decoding="async">
          </div>
          <div class="selector-instrument-copy">
            <h3>
              <a :href="item.href">
                {{ item.name }} <span aria-hidden="true">→</span>
              </a>
            </h3>
            <p>{{ isComparing ? item.preview : item.fit }}</p>
            <template v-if="!isComparing">
              <p>{{ item.benefit }}</p>
              <ul class="selector-variants">
                <li v-for="variant in item.variants" :key="variant.code">
                  <strong class="selector-model">{{ variant.code }}</strong>
                  <span>{{ variant.label }} · {{ copy.resolution }} {{ variant.resolution }}</span>
                </li>
              </ul>
              <p v-if="item.key !== 'sliding'">{{ formatResolution(inclinometerResolution.automatedCustom) }} · {{ copy.customResolution }}</p>
            </template>
          </div>
        </article>
      </div>
      <div v-if="!isComparing" class="selector-result-notes">
        <div v-if="result.reasons.length && result.state !== 'conflict'">
          <h3>{{ copy.reason }}</h3>
          <ul class="selector-reasons">
            <li v-for="reason in result.reasons" :key="reason">{{ copy.values[reason] }}</li>
          </ul>
        </div>
        <div v-if="result.checks.length">
          <h3>{{ copy.checks }}</h3>
          <ul class="selector-checks">
            <li v-for="check in result.checks" :key="check">{{ copy.review[check] }}</li>
          </ul>
        </div>
      </div>
      <button v-if="hasAnswer" class="selector-request" type="button" @click="prepareEnquiry">
        {{ enquiryOpen ? copy.enquiryTitle : copy.request }} <span aria-hidden="true">→</span>
      </button>
    </section>

    <section v-if="enquiryOpen" class="selector-enquiry" aria-labelledby="selector-enquiry-heading">
      <h2 id="selector-enquiry-heading" ref="enquiryHeading" tabindex="-1">{{ copy.enquiryTitle }}</h2>
      <p v-if="enquiry.brief">{{ copy.enquiryHint }}</p>
      <ContactInquiryForm :product-name="enquiry.product" :locale="locale" :project-brief="enquiry.brief" />
    </section>

    <section v-if="isComparing" class="selector-advantages" aria-labelledby="selector-examples">
      <h2 id="selector-examples">{{ locale === 'es' ? '¿Qué lecturas necesita?' : 'Which readings do you need?' }}</h2>
      <div v-if="locale === 'es'" class="selector-evidence">
        <article>
          <h3>Varios sondeos por visita</h3>
          <p>Con tubería ranurada y acceso periódico, una sola sonda puede recorrer varios sondeos.</p>
          <a href="/es/products/deformation-monitoring/sliding-inclinometer">Inclinómetro deslizante</a>
        </article>
        <article>
          <h3>Lecturas entre visitas</h3>
          <p>Para registrar movimientos a profundidades concretas, compare la posición de los sensores con las zonas de interés.</p>
          <a href="/es/products/deformation-monitoring/in-place-inclinometer">Inclinómetro fijo (IPI)</a>
        </article>
        <article>
          <h3>Asentamiento o convergencia</h3>
          <p>Para un tramo horizontal o un anillo de túnel, indique el recorrido y el punto de salida del cable.</p>
          <a href="/es/products/deformation-monitoring/flexible-inclinometer">Inclinómetro flexible</a>
        </article>
      </div>
      <div v-else class="selector-evidence">
        <article>
          <h3>Monthly checks across several boreholes</h3>
          <p>Can a technician visit every casing on schedule? With grooved casing and reliable access, start with a sliding probe.</p>
          <a href="/solutions/portable-inclinometer-a0-a180-checksum-field-guide">Check paired A0/A180 readings →</a>
        </article>
        <article>
          <h3>Movement between excavation stages</h3>
          <p>If a crew cannot return for each stage, compare fixed IPI readings at selected depths with a full flexible profile.</p>
          <a href="/solutions/flexible-inclinometer-vs-in-place-inclinometer-tco-accuracy">Compare IPI and flexible array costs →</a>
        </article>
        <article>
          <h3>Settlement along an embankment</h3>
          <p>For a horizontal line, start with a flexible array. Mark the section you need to measure and where the cable can exit.</p>
          <a href="/solutions/flexible-inclinometer-specification-guide-for-geotechnical-monitoring-procurement">Specify a flexible array →</a>
        </article>
      </div>
    </section>

    <section class="selector-advantages" aria-labelledby="selector-advantages-heading">
      <h2 id="selector-advantages-heading">{{ copy.advantagesTitle }}</h2>
      <div class="selector-evidence">
        <article v-for="[title, detail, label, href] in copy.advantages" :key="title">
          <h3>{{ title }}</h3>
          <p>{{ detail }}</p>
          <a v-if="href" :href="href">{{ label }} <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </section>

  </div>
</template>

<style scoped>
.selector-page {
  --selector-ink: #2e393e;
  --selector-muted: #566572;
  --selector-line: #dfe4e7;
  --selector-accent: #9d492e;
  --selector-photo: #f6f7f7;
  width: min(calc(100% - clamp(2rem, 8vw, 7rem)), 1080px);
  max-width: none;
  margin: clamp(1.35rem, 3vw, 2.6rem) auto clamp(2.5rem, 6vw, 4.5rem);
  padding: 0;
  color: var(--selector-ink);
}
.selector-page :is(h1, h2, h3) { color: inherit; line-height: 1.15; margin: 0; }
.selector-page :is(a, button, select, input, summary):focus-visible { outline: 2px solid var(--selector-accent); outline-offset: 3px; }
.selector-page p { margin: 0; }
.selector-back { display: inline-flex; align-items: center; gap: .4rem; color: var(--selector-muted); font-size: .87rem; font-weight: 650; }
.selector-back:hover { color: var(--selector-accent); }
.selector-header { margin: .8rem 0 1.35rem; }
.selector-header h1 {
  font-size: clamp(2rem, 4.6vw, 3.35rem);
  font-weight: 780;
  letter-spacing: -.04em;
  text-wrap: balance;
}
.selector-header p { margin-top: .48rem; color: var(--selector-muted); font-size: clamp(.95rem, 1.45vw, 1.07rem); }
.selector-downloads { display: flex; flex-wrap: wrap; gap: .2rem 1.2rem; margin-top: .55rem; }
.selector-guide-download {
  display: inline-block;
  color: var(--selector-accent);
  font-size: .91rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: .18em;
}
.selector-guide-download:hover { color: var(--selector-ink); }
.selector-controls {
  padding: clamp(.85rem, 2.2vw, 1.32rem) clamp(.85rem, 2.2vw, 1.32rem) .3rem;
  background: #fff;
  border: 1px solid var(--selector-line);
  border-radius: 10px;
}
.selector-controls fieldset { border: 0; min-width: 0; margin: 0; padding: 0; }
.selector-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.selector-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .85rem; }
.selector-field, .selector-advanced label { display: grid; min-width: 0; align-content: end; gap: .3rem; font-size: .86rem; font-weight: 670; }
.selector-select { position: relative; min-width: 0; }
.selector-fields :is(select, input) {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: .55rem .7rem;
  border: 1px solid #cbd3d9;
  border-radius: 6px;
  background: #fafbfc;
  color: var(--selector-ink);
  font: inherit;
  font-weight: 450;
}
.selector-fields .selector-select select {
  -webkit-appearance: none;
  appearance: none;
  height: 44px;
  padding-inline-end: 2.05rem;
  background-image: none;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.selector-select::after {
  content: '';
  position: absolute;
  inset-inline-end: .85rem;
  top: calc(50% - .32rem);
  width: .45rem;
  height: .45rem;
  border: solid var(--selector-muted);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
  pointer-events: none;
}
.selector-fields :is(select, input):hover { border-color: #889ba7; }
.selector-advanced { margin-top: .8rem; border-top: 1px solid var(--selector-line); }
.selector-advanced summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .6rem;
  min-height: 56px;
  color: var(--selector-ink);
  font-size: .86rem;
  font-weight: 680;
  cursor: pointer;
  list-style: none;
}
.selector-advanced summary::-webkit-details-marker { display: none; }
.selector-advanced summary small { margin-inline-start: .35rem; color: var(--selector-muted); font-size: .75rem; font-weight: 500; }
.selector-advanced-toggle {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: .55rem;
  box-sizing: border-box;
  min-width: 7rem;
  min-height: 44px;
  padding: .5rem .75rem;
  border: 1px solid #dfaa94;
  border-radius: 6px;
  background: #fff0e8;
  color: #873d25;
  font-size: .9rem;
  font-weight: 720;
}
.selector-advanced summary:hover .selector-advanced-toggle { background: #fce2d5; }
.selector-advanced-toggle::after {
  content: '';
  width: .47rem;
  height: .47rem;
  margin-top: -.22rem;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.selector-advanced[open] .selector-advanced-toggle::after { margin-top: .22rem; transform: rotate(225deg); }
.selector-advanced-collapse, .selector-advanced[open] .selector-advanced-expand { display: none; }
.selector-advanced[open] .selector-advanced-collapse { display: inline; }
.selector-advanced-body { padding: .25rem 0 .85rem; }
.selector-advanced .selector-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.selector-advanced fieldset + fieldset { margin-top: 1rem; }
.selector-advanced legend { margin-bottom: .45rem; font-size: .94rem; font-weight: 740; }
.selector-control-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .95rem; }
.selector-jump { display: none; }
.selector-clear, .selector-jump {
  min-height: 42px;
  padding: 0;
  background: transparent;
  color: var(--selector-muted);
  text-decoration: underline;
  text-underline-offset: .2em;
  font-size: .84rem;
  cursor: pointer;
}
.selector-results { margin-top: clamp(1.4rem, 3vw, 2.2rem); }
.selector-result-head h2, .selector-enquiry h2, .selector-advantages h2 {
  font-size: clamp(1.28rem, 2.45vw, 1.75rem);
  font-weight: 720;
  letter-spacing: -.025em;
  scroll-margin-top: 11rem;
}
.selector-result-head p { max-width: 72ch; margin-top: .5rem; color: var(--selector-muted); }
.selector-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: clamp(.75rem, 2vw, 1.3rem);
  margin-top: .9rem;
}
.selector-instrument {
  display: grid;
  align-content: start;
  overflow: clip;
  border: 1px solid var(--selector-line);
  border-radius: 9px;
  background: #fff;
}
.selector-photo {
  display: grid;
  place-items: center;
  padding: .65rem 1rem;
  min-width: 0;
  background: var(--selector-photo);
}
.selector-photo img {
  display: block;
  width: 100%;
  height: clamp(118px, 17vw, 190px);
  object-fit: contain;
  mix-blend-mode: multiply;
}
.selector-instrument-copy { min-width: 0; padding: .85rem .95rem 1rem; }
.selector-instrument h3 { font-size: clamp(.99rem, 1.6vw, 1.14rem); font-weight: 720; }
.selector-instrument h3 a { display: flex; justify-content: space-between; gap: .45rem; color: inherit; text-underline-offset: .18em; }
.selector-instrument h3 a:hover { color: var(--selector-accent); text-decoration: underline; }
.selector-instrument h3 a span { flex: none; color: var(--selector-accent); }
.selector-instrument p { margin-top: .38rem; color: var(--selector-muted); font-size: .88rem; line-height: 1.45; }
.selector-variants { display: grid; gap: .35rem; margin: .75rem 0 .25rem; padding: 0; list-style: none; }
.selector-variants li { display: grid; gap: .15rem; padding: .45rem .65rem; border-left: 2px solid var(--selector-line); background: var(--selector-photo); font-size: .8rem; }
.selector-model { color: var(--selector-accent); font-weight: 740; }
.selector-gallery--single .selector-instrument { grid-template-columns: minmax(0, 30%) minmax(0, 1fr); align-items: stretch; }
.selector-gallery--single .selector-instrument-copy { align-self: center; padding: 1rem clamp(1rem, 3vw, 2rem); }
.selector-result-notes {
  display: flex;
  flex-wrap: wrap;
  gap: .8rem 2rem;
  margin-top: .85rem;
}
.selector-result-notes > div { max-width: 70ch; }
.selector-result-notes h3 { font-size: .89rem; font-weight: 700; }
.selector-reasons { display: flex; flex-wrap: wrap; list-style: none; gap: .35rem; padding: 0; margin: .4rem 0 0; }
.selector-reasons li { border: 1px solid var(--selector-line); background: #fff; padding: .18rem .5rem; border-radius: 4px; font-size: .8rem; }
.selector-checks { margin: .35rem 0 0; padding-left: 1.15rem; color: var(--selector-muted); font-size: .88rem; }
.selector-checks li + li { margin-top: .24rem; }
.selector-request {
  min-height: 44px;
  margin-top: 1rem;
  padding: .6rem .85rem;
  border-radius: 6px;
  color: #20140e;
  background: var(--sc-orange);
  font-weight: 700;
  cursor: pointer;
}
.selector-request:hover { background: #d96236; }
.selector-advantages, .selector-enquiry { margin-top: clamp(1.9rem, 4vw, 3rem); }
.selector-advantages { padding-top: .95rem; border-top: 1px solid var(--selector-line); }
.selector-advantages h2 { font-size: 1.18rem; }
.selector-evidence { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .85rem clamp(.75rem, 2vw, 1.3rem); margin-top: .75rem; }
.selector-evidence h3 { font-size: .95rem; font-weight: 700; }
.selector-evidence p { margin-top: .3rem; color: var(--selector-muted); font-size: .87rem; line-height: 1.48; }
.selector-evidence a { display: inline-block; margin-top: .48rem; color: var(--selector-accent); font-size: .85rem; font-weight: 700; text-underline-offset: .18em; }
.selector-evidence a:hover { text-decoration: underline; }
.selector-enquiry { max-width: 48rem; padding: clamp(.95rem, 2.5vw, 1.65rem); border: 1px solid var(--selector-line); border-radius: 10px; background: #fff; }
.selector-enquiry > p { margin-top: .4rem; color: var(--selector-muted); }
.selector-enquiry :deep(.sc-form) { margin-top: 1rem; }
.selector-fields--depth { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 720px) {
  .selector-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .selector-fields--quick { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .selector-fields--depth { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .selector-gallery { grid-template-columns: minmax(0, 1fr); }
  .selector-gallery { gap: .6rem; }
  .selector-gallery .selector-instrument { grid-template-columns: minmax(0, 1fr); }
  .selector-photo { padding: .75rem; }
  .selector-photo img { height: clamp(145px, 42vw, 200px); }
  .selector-gallery .selector-instrument-copy { padding: .75rem .8rem; align-self: center; }
  .selector-evidence { grid-template-columns: minmax(0, 1fr); }
  .selector-jump { display: inline-flex; align-items: center; gap: .28rem; color: var(--selector-accent); font-weight: 700; }
}
@media (max-width: 580px) {
  .selector-fields--quick { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 460px) {
  .selector-fields, .selector-advanced .selector-fields { grid-template-columns: minmax(0, 1fr); }
  .selector-fields :is(select, input) { font-size: 1rem; }
  .selector-advanced summary small { display: block; margin-inline-start: 0; }
}
</style>
