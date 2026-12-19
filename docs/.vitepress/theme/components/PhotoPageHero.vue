<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true }
})
</script>

<template>
  <header class="sc-photo-page-hero">
    <img class="sc-photo-page-hero-image" :src="image" alt="" aria-hidden="true" fetchpriority="high" decoding="async">
    <div class="sc-photo-page-hero-content">
      <h1>{{ title }}</h1>
      <div class="sc-heading-line"></div>
      <p>{{ description }}</p>
    </div>
  </header>
</template>

<style scoped>
.sc-photo-page-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  align-items: center;
  min-height: clamp(16rem, 25vw, 22rem);
  padding-block: clamp(2.5rem, 6vw, 4.65rem);
  background: #22313c;
  color: #fff;
}
.sc-photo-page-hero-image,
.sc-photo-page-hero::before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.sc-photo-page-hero-image {
  max-width: none;
  object-fit: cover;
  object-position: var(--sc-photo-hero-position, center 19%);
  z-index: -2;
}
.sc-photo-page-hero::before {
  content: '';
  background: linear-gradient(95deg, #22313ce8 0%, #22313cbf 49%, #22313c59 100%);
  z-index: -1;
}
.sc-photo-page-hero-content {
  width: min(calc(100% - clamp(2rem, 8vw, 6rem)), 1080px);
  margin-inline: auto;
}
.sc-photo-page-hero h1 {
  max-width: 19ch;
  margin: 0;
  color: inherit;
  font-size: clamp(2rem, 5.2vw, 3.3rem);
  font-weight: 850;
  line-height: 1.08;
  letter-spacing: -.025em;
}
.sc-photo-page-hero .sc-heading-line {
  width: 4.3rem;
  height: 4px;
  margin: clamp(.8rem, 2.3vw, 1.45rem) 0;
  background: var(--sc-orange);
}
.sc-photo-page-hero p {
  max-width: 57ch;
  margin: 0;
  color: #fff;
  font-size: clamp(.98rem, 2vw, 1.12rem);
  line-height: 1.55;
}
@media (max-width: 700px) {
  .sc-photo-page-hero { min-height: 13.3rem; padding-block: 2.25rem; }
  .sc-photo-page-hero-image { object-position: var(--sc-photo-hero-mobile-position, 63% 37%); }
  .sc-photo-page-hero::before { background: linear-gradient(90deg, #192633ed 6%, #192633d1 64%, #1926338c 100%); }
}
</style>
