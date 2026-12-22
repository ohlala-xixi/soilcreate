<script setup>
import { computed } from 'vue'
import PhotoPageHero from './PhotoPageHero.vue'
import { mediaChannels, mediaPageNames, productDocuments, protocolDocuments, resourceRoute, userManuals, youtubeVideos } from '../data/resources.js'

const props = defineProps({
  locale: { type: String, default: 'en' },
  page: { type: String, default: 'downloads' }
})

const copy = computed(() => props.locale === 'es' ? {
  downloads: 'Centro de descargas',
  media: mediaPageNames.es,
  downloadsIntro: 'Folletos, guías de selección, manuales de usuario y protocolos de SoilCreate.',
  mediaIntro: 'Videos de uso de los equipos, demostraciones de software y presentaciones de SoilCreate y sus productos.',
  productDocuments: 'Folletos y guías',
  userManuals: 'Manuales de usuario',
  protocols: 'Protocolos de comunicación',
  download: 'Descargar PDF',
  watchOnYouTube: 'Ver en YouTube',
  videoInstallation: 'Instalación y operación',
  videoIntroduction: 'Introducción y operación',
  videoSlidingInclinometer: 'Inclinómetro deslizante',
  channel: 'Ver canal de YouTube',
  linkedInTitle: 'SoilCreate en LinkedIn',
  linkedInAction: 'Visitar página',
  howToVideos: 'Videos de uso',
  softwareDemos: 'Demostraciones de software',
  companyVideos: 'Presentaciones de la empresa y los productos',
  noVideos: 'Aún no hay videos en esta sección.',
  navigation: 'Recursos de SoilCreate'
} : {
  downloads: 'Download Center',
  media: mediaPageNames.en,
  downloadsIntro: 'Brochures, selection guides, user manuals and protocols for SoilCreate instruments.',
  mediaIntro: 'Equipment how-to videos, software demos and introductions to SoilCreate and its products.',
  productDocuments: 'Brochures & guides',
  userManuals: 'User manuals',
  protocols: 'Communication protocols',
  download: 'Download PDF',
  watchOnYouTube: 'Watch on YouTube',
  videoInstallation: 'Installation and operation',
  videoIntroduction: 'Introduction and operation',
  videoSlidingInclinometer: 'Sliding Inclinometer',
  channel: 'View YouTube channel',
  linkedInTitle: 'SoilCreate on LinkedIn',
  linkedInAction: 'Visit company page',
  howToVideos: 'How-to Videos',
  softwareDemos: 'Software Demos',
  companyVideos: 'Company & Product Videos',
  noVideos: 'No videos are available in this section yet.',
  navigation: 'SoilCreate resources'
})

const resources = computed(() => [
  { id: 'product-documents', title: copy.value.productDocuments, files: productDocuments },
  { id: 'user-manuals', title: copy.value.userManuals, files: Object.values(userManuals) },
  { id: 'communication-protocols', title: copy.value.protocols, files: protocolDocuments }
])
const videoSections = computed(() => [
  { id: 'how-to-videos', title: copy.value.howToVideos },
  { id: 'software-demos', title: copy.value.softwareDemos },
  { id: 'company-product-videos', title: copy.value.companyVideos }
])
</script>

<template>
  <div class="sc-resources">
    <PhotoPageHero
      :class="{ 'sc-media-photo-hero': page === 'media' }"
      :title="copy[page]"
      :description="page === 'downloads' ? copy.downloadsIntro : copy.mediaIntro"
      :image="page === 'downloads'
        ? '/images/shared/hero/download-center-coastal-infrastructure.webp?v=20261203'
        : '/images/shared/hero/media-forested-slope.webp?v=20261203'"
    />
    <div class="sc-resources-nav-wrap">
      <nav class="sc-resources-inner sc-resources-nav" :aria-label="copy.navigation">
        <a v-for="item in ['downloads', 'media']" :key="item" :href="resourceRoute(locale, item)" :aria-current="page === item ? 'page' : undefined">
          {{ copy[item] }}
        </a>
      </nav>
    </div>

    <div v-if="page === 'downloads'" class="sc-resources-inner sc-resources-body">
      <section v-for="group in resources" :key="group.id" class="sc-resources-group" :aria-labelledby="group.id">
        <h2 :id="group.id">{{ group.title }}</h2>
        <ul class="sc-documents-list">
          <li v-for="file in group.files" :key="file.href">
            <a class="sc-document-link" :href="file.href" :download="file.filename || ''" type="application/pdf">
              <span class="sc-document-text">
                <strong>{{ file[locale].title }}</strong>
                <span>{{ file.description[locale] }}</span>
                <small>{{ file[locale].details }}</small>
              </span>
              <span class="sc-document-action">{{ copy.download }} <span aria-hidden="true">↓</span></span>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <div v-else class="sc-resources-inner sc-resources-body sc-media-library">
      <a class="sc-linkedin-banner" :href="mediaChannels.linkedIn" target="_blank" rel="noopener noreferrer">
        <span class="sc-linkedin-logo">
          <img src="/images/logo/soilcreate-icon.png" alt="" aria-hidden="true" width="38" height="38" decoding="async">
        </span>
        <span class="sc-linkedin-title">{{ copy.linkedInTitle }}</span>
        <span class="sc-linkedin-action">{{ copy.linkedInAction }} <span aria-hidden="true">↗</span></span>
      </a>
      <section v-for="section in videoSections" :key="section.id" class="sc-video-section" :aria-labelledby="section.id">
        <h2 :id="section.id">{{ section.title }}</h2>
        <ul v-if="youtubeVideos[section.id].length" class="sc-video-list">
          <li v-for="video in youtubeVideos[section.id]" :key="video.id">
            <a class="sc-video-card" :href="'https://www.youtube.com/watch?v=' + video.id" target="_blank" rel="noopener noreferrer">
              <span class="sc-video-photo">
                <img :src="video.image" alt="" aria-hidden="true" width="320" height="240" loading="lazy" decoding="async">
              </span>
              <span class="sc-video-caption">
                <strong>{{ video.title[locale] }}</strong>
                <span>{{ copy[video.topic || 'videoInstallation'] }}</span>
                <span class="sc-video-action">{{ copy.watchOnYouTube }} <span aria-hidden="true">↗</span></span>
              </span>
            </a>
          </li>
        </ul>
        <p v-else class="sc-video-empty">{{ copy.noVideos }}</p>
      </section>
      <aside class="sc-media-channels">
        <a :href="mediaChannels.youtube" target="_blank" rel="noopener noreferrer">{{ copy.channel }} <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.sc-resources {
  --resource-ink: #29353d;
  --resource-muted: #51616f;
  --resource-line: #dce4e9;
  --resource-accent: #a64225;
  background: #fff;
  color: var(--resource-ink);
}
.sc-resources-inner {
  width: min(calc(100% - clamp(2rem, 8vw, 6rem)), 1080px);
  margin-inline: auto;
}
.sc-media-photo-hero {
  --sc-photo-hero-position: center 52%;
  --sc-photo-hero-mobile-position: center 44%;
}
.sc-resources h2 {
  color: inherit;
  line-height: 1.12;
  margin: 0;
}
.sc-resources-nav-wrap { border-bottom: 1px solid var(--resource-line); background: #fff; }
.sc-resources-nav { display: flex; flex-wrap: wrap; column-gap: clamp(1rem, 3vw, 2rem); }
.sc-resources-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  border-bottom: 3px solid transparent;
  padding-inline: .18rem;
  color: var(--resource-muted);
  font-weight: 720;
}
.sc-resources-nav a:is([aria-current="page"], :hover) { color: var(--resource-accent); border-color: currentColor; }
.sc-resources-body { padding-block: clamp(1.6rem, 4vw, 3rem) clamp(3rem, 7vw, 5.5rem); }
.sc-resources h2 { font-size: clamp(1.2rem, 2.5vw, 1.55rem); font-weight: 760; }
.sc-resources-group + .sc-resources-group { margin-top: 2.1rem; }
.sc-documents-list { margin: .85rem 0 0; padding: 0; list-style: none; border: 1px solid var(--resource-line); border-radius: 8px; }
.sc-documents-list li + li { border-top: 1px solid var(--resource-line); }
.sc-document-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding: 1rem clamp(.9rem, 2.5vw, 1.55rem);
  color: var(--resource-ink);
}
.sc-document-link:hover { color: var(--resource-ink); background: #f7f9fa; }
.sc-document-text { display: grid; gap: .24rem; }
.sc-document-text strong { font-size: 1rem; }
.sc-document-text > span { color: var(--resource-muted); font-size: .9rem; line-height: 1.45; }
.sc-document-text small { color: var(--resource-muted); font-size: .78rem; }
.sc-document-action {
  display: inline-flex;
  gap: .5rem;
  white-space: nowrap;
  color: var(--resource-accent);
  font-size: .88rem;
  font-weight: 760;
}
.sc-document-link:hover .sc-document-action { text-decoration: underline; text-underline-offset: .19em; }
.sc-resources :is(a, button):focus-visible { outline: 2px solid var(--resource-accent); outline-offset: 3px; }

.sc-resources .sc-linkedin-banner {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: .55rem 1rem;
  min-height: 9rem;
  padding: clamp(1rem, 3vw, 1.9rem);
  border-left: 4px solid var(--sc-orange);
  border-radius: 8px;
  background:
    linear-gradient(94deg, #202d35 23%, #202d35f2 44%, #202d354d 100%),
    #202d35 url('/images/case/bridge-structure/bridge-structure-hero.jpg') right 42% / 71% auto no-repeat;
  color: #fff;
}
.sc-linkedin-logo {
  display: grid;
  place-items: center;
  width: clamp(2.75rem, 6vw, 3.5rem);
  aspect-ratio: 1;
  border-radius: 8px;
  background: #fff;
}
.sc-linkedin-logo img { width: 70%; height: 70%; object-fit: contain; }
.sc-linkedin-title { font-size: clamp(1.17rem, 3vw, 1.85rem); font-weight: 760; line-height: 1.14; }
.sc-linkedin-action {
  justify-self: start;
  padding: .65rem .9rem;
  border-radius: 5px;
  background: #faa479;
  color: #29231f;
  font-size: .9rem;
  font-weight: 750;
}
.sc-linkedin-action span { margin-left: .1rem; white-space: nowrap; }
.sc-resources .sc-linkedin-banner:hover { color: #fff; }
.sc-linkedin-banner:hover .sc-linkedin-action { background: #ffba94; text-decoration: underline; text-underline-offset: .19em; }

.sc-video-section { padding: 1.35rem 0; border-bottom: 1px solid var(--resource-line); }
.sc-video-section:first-of-type { margin-top: .25rem; }
.sc-video-section h2 { scroll-margin-top: 9rem; }
.sc-video-empty { color: var(--resource-muted); margin: .42rem 0 0; }
.sc-video-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(.6rem, 2vw, 1rem);
  list-style: none;
  padding: 0;
  margin: .9rem 0 0;
}
.sc-video-list > li { min-width: 0; }
.sc-video-card {
  display: grid;
  grid-template-rows: auto 1fr;
  height: 100%;
  border: 1px solid var(--resource-line);
  border-radius: 8px;
  color: var(--resource-ink);
  background: #fff;
}
.sc-video-photo {
  display: grid;
  aspect-ratio: 4 / 3;
  padding: clamp(.48rem, 1.3vw, .85rem);
  border-bottom: 1px solid var(--resource-line);
  background: #fff;
  border-radius: 7px 7px 0 0;
}
.sc-video-photo img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: contain; }
.sc-video-caption {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .38rem;
  padding: clamp(.65rem, 1.5vw, .95rem);
  color: var(--resource-muted);
  font-size: .875rem;
  line-height: 1.4;
}
.sc-video-caption strong {
  color: var(--resource-ink);
  font-size: clamp(.94rem, 1.7vw, 1.08rem);
  font-weight: 760;
}
.sc-video-card:hover { border-color: var(--resource-accent); }
.sc-video-action { margin-top: auto; padding-top: .22rem; }
.sc-media-channels { padding-top: 1rem; }
.sc-media-channels a, .sc-video-action { color: var(--resource-accent); font-size: .85rem; font-weight: 740; }
.sc-media-channels a:hover, .sc-video-card:hover .sc-video-action { text-decoration: underline; text-underline-offset: .19em; }

@media (max-width: 850px) {
  .sc-video-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 650px) {
  .sc-document-link { align-items: flex-start; flex-direction: column; gap: .65rem; }
  .sc-resources .sc-linkedin-banner {
    grid-template-columns: auto minmax(0, 1fr);
    background:
      linear-gradient(94deg, #202d35f7 12%, #202d35d9 65%, #202d3566),
      #202d35 url('/images/case/bridge-structure/bridge-structure-hero.jpg') center / cover no-repeat;
  }
  .sc-linkedin-logo { grid-row: span 2; }
  .sc-linkedin-action { grid-column: 2; }
}
</style>
