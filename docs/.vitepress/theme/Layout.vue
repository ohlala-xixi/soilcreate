<script setup>
import { Content, useData, useRoute } from 'vitepress'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ProductLayout from './components/ProductLayout.vue'
import CaseStudyLayout from './components/CaseStudyLayout.vue'
import SeoArticleLayout from './components/SeoArticleLayout.vue'
import InquiryModal from './components/InquiryModal.vue'
import FloatingInclinometerSelector from './components/FloatingInclinometerSelector.vue'
import NewYearGreeting from './components/NewYearGreeting.vue'
import { onMounted, onUnmounted, watch } from 'vue'
import { openInquiry } from './utils/inquiry.js'
import { initSmartInquiryTriggers } from './utils/smartInquiryTriggers.js'

import { recentContent, trackProductPage, trackResourceClick } from './utils/contentAttribution.js'

const route = useRoute()
const { frontmatter } = useData()

const handleGlobalEnquiryClick = (event) => {
  const target = event.target.closest?.('.sc-js-enquiry')
  if (!target) return
  openInquiry(target.dataset.product || 'General Inquiry')
}

let stopPageTracking
let disposeSmartInquiryTriggers

onMounted(() => {
  recentContent() // prune expired touches even when the visitor never submits
  stopPageTracking = watch(() => route.path.split(/[?#]/)[0], trackProductPage, { immediate: true })
  document.addEventListener('click', trackResourceClick, true)
  document.addEventListener('auxclick', trackResourceClick, true)
  document.addEventListener('click', handleGlobalEnquiryClick)
  disposeSmartInquiryTriggers = initSmartInquiryTriggers()
})

onUnmounted(() => {
  stopPageTracking?.()
  document.removeEventListener('click', trackResourceClick, true)
  document.removeEventListener('auxclick', trackResourceClick, true)
  document.removeEventListener('click', handleGlobalEnquiryClick)
  disposeSmartInquiryTriggers?.()
})
</script>

<template>
  <noscript>
    <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NXV7CZGC" height="0" width="0" style="display:none;visibility:hidden"></iframe>
  </noscript>
  <Header v-if="!frontmatter.minimalChrome" />
  <main class="sc-main">
    <ProductLayout v-if="frontmatter.layout === 'product'" />
    <CaseStudyLayout v-else-if="frontmatter.layout === 'case-study'" />
    <SeoArticleLayout v-else-if="frontmatter.layout === 'seo-article'" />
    <Content v-else />
  </main>
  <Footer v-if="!frontmatter.minimalChrome" />
  <FloatingInclinometerSelector v-if="!frontmatter.minimalChrome && !frontmatter.worksheetLink" />
  <InquiryModal />
  <NewYearGreeting />
</template>
