<script setup>
import { computed, nextTick, ref } from 'vue'
import { mediaChannels, productDocuments, protocolDocuments, resourceRoute, userManuals, youtubeVideos } from '../data/resources.js'

const props = defineProps({
  locale: { type: String, default: 'en' },
  page: { type: String, default: 'downloads' }
})

const copy = computed(() => props.locale === 'es' ? {
  downloads: 'Centro de descargas',
  media: 'Videos y medios',
  downloadsIntro: 'Folletos, guías de selección, manuales de usuario y protocolos de SoilCreate.',
  mediaIntro: 'Videos de uso de los equipos y presentaciones de SoilCreate y sus productos.',
  productDocuments: 'Folletos y guías',
  userManuals: 'Manuales de usuario',
  protocols: 'Protocolos de comunicación',
  download: 'Descargar PDF',
  play: 'Reproducir video',
  watch: 'Ver en YouTube',
  channel: 'Ver canal de YouTube',
  linkedInTitle: 'SoilCreate en LinkedIn',
  linkedInAction: 'Visitar página',
  howToVideos: 'Videos de uso',
  companyVideos: 'Presentaciones de la empresa y los productos',
  noVideos: 'Aún no hay videos en esta sección.',
  viewManuals: 'Consultar manuales de usuario',
  viewProducts: 'Explorar productos',
  navigation: 'Recursos de SoilCreate'
} : {
  downloads: 'Download Center',
  media: 'Videos & Media',
  downloadsIntro: 'Brochures, selection guides, user manuals and protocols for SoilCreate instruments.',
  mediaIntro: 'Equipment how-to videos and introductions to SoilCreate and its products.',
  productDocuments: 'Brochures & guides',
  userManuals: 'User manuals',
  protocols: 'Communication protocols',
  download: 'Download PDF',
  play: 'Play video',
  watch: 'Watch on YouTube',
  channel: 'View YouTube channel',
  linkedInTitle: 'SoilCreate on LinkedIn',
  linkedInAction: 'Visit company page',
  howToVideos: 'How-to Videos',
  companyVideos: 'Company & Product Videos',
  noVideos: 'No videos are available in this section yet.',
  viewManuals: 'Browse user manuals',
  viewProducts: 'Explore products',
  navigation: 'SoilCreate resources'
})

const resources = computed(() => [
  { id: 'product-documents', title: copy.value.productDocuments, files: productDocuments },
  { id: 'user-manuals', title: copy.value.userManuals, files: Object.values(userManuals) },
  { id: 'communication-protocols', title: copy.value.protocols, files: protocolDocuments }
])
const videoSections = computed(() => [
  {
    id: 'how-to-videos',
    title: copy.value.howToVideos,
    linkLabel: copy.value.viewManuals,
    href: resourceRoute(props.locale) + '#user-manuals'
  },
  {
    id: 'company-product-videos',
    title: copy.value.companyVideos,
    linkLabel: copy.value.viewProducts,
    href: props.locale === 'es' ? '/es/products/' : '/products/'
  }
])
const activeVideo = ref(null)
async function playVideo(id, event) {
  const container = event.currentTarget.parentElement
  activeVideo.value = id
  await nextTick()
  container.querySelector('iframe')?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="sc-resources">
    <header class="sc-resources-header">
      <div class="sc-resources-inner">
        <h1>{{ copy[page] }}</h1>
        <p>{{ page === 'downloads' ? copy.downloadsIntro : copy.mediaIntro }}</p>
        <nav class="sc-resources-nav" :aria-label="copy.navigation">
          <a v-for="item in ['downloads', 'media']" :key="item" :href="resourceRoute(locale, item)" :aria-current="page === item ? 'page' : undefined">
            {{ copy[item] }}
          </a>
        </nav>
      </div>
    </header>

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
        <span class="sc-linkedin-badge" aria-hidden="true">in</span>
        <span class="sc-linkedin-title">{{ copy.linkedInTitle }}</span>
        <span class="sc-linkedin-action">{{ copy.linkedInAction }} <span aria-hidden="true">↗</span></span>
      </a>
      <section v-for="section in videoSections" :key="section.id" class="sc-video-section" :aria-labelledby="section.id">
        <h2 :id="section.id">{{ section.title }}</h2>
        <article v-for="video in youtubeVideos[section.id]" :key="video.id" class="sc-media-feature">
          <div class="sc-media-player">
            <iframe
              v-if="activeVideo === video.id"
              :src="'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1'"
              :title="video.title"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
            <button v-else type="button" :aria-label="copy.play + ' · ' + video.title" @click="playVideo(video.id, $event)">
              <img :src="'https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg'" alt="" width="480" height="360" decoding="async" loading="lazy">
              <span aria-hidden="true">▶</span>
            </button>
          </div>
          <div class="sc-media-feature-copy">
            <h3>{{ video.title }}</h3>
            <a :href="'https://www.youtube.com/watch?v=' + video.id" target="_blank" rel="noopener noreferrer">{{ copy.watch }} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <div v-if="!youtubeVideos[section.id].length" class="sc-video-empty">
          <p>{{ copy.noVideos }}</p>
          <a :href="section.href">{{ section.linkLabel }} <span aria-hidden="true">→</span></a>
        </div>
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
  --resource-surface: #f2f5f7;
  background: #fff;
  color: var(--resource-ink);
}
.sc-resources-inner {
  width: min(calc(100% - clamp(2rem, 8vw, 6rem)), 1080px);
  margin-inline: auto;
}
.sc-resources-header {
  padding-top: clamp(2.15rem, 6vw, 4.5rem);
  border-bottom: 1px solid var(--resource-line);
  background: var(--resource-surface);
}
.sc-resources h1, .sc-resources h2 {
  color: inherit;
  line-height: 1.12;
  margin: 0;
}
.sc-resources h1 {
  font-size: clamp(2rem, 5vw, 3.55rem);
  font-weight: 800;
  letter-spacing: -.04em;
}
.sc-resources-header p { color: var(--resource-muted); margin: .65rem 0 1.5rem; max-width: 58ch; }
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

.sc-media-library { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; }
.sc-resources .sc-linkedin-banner {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: .45rem 1rem;
  padding: clamp(.9rem, 2.4vw, 1.35rem);
  border: 1px solid #255675;
  border-left: 4px solid #5eafe8;
  border-radius: 8px;
  background: #102f45;
  color: #fff;
}
.sc-resources .sc-linkedin-banner:hover { background: #18435f; color: #fff; }
.sc-linkedin-badge {
  display: grid;
  place-items: center;
  width: 2.65rem;
  aspect-ratio: 1;
  border-radius: .3rem;
  background: #0a66c2;
  color: #fff;
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -.05em;
}
.sc-linkedin-title { font-size: clamp(1rem, 2.6vw, 1.3rem); font-weight: 760; line-height: 1.2; }
.sc-linkedin-action { color: #c5e4fc; font-size: .9rem; font-weight: 700; }
.sc-linkedin-action span { margin-left: .2rem; white-space: nowrap; }
.sc-linkedin-banner:hover .sc-linkedin-action { text-decoration: underline; text-underline-offset: .19em; }
.sc-video-section, .sc-media-feature { border: 1px solid var(--resource-line); border-radius: 8px; }
.sc-video-section { padding: clamp(1rem, 2.4vw, 1.55rem); }
.sc-video-section h2, #user-manuals { scroll-margin-top: 9rem; }
.sc-media-feature, .sc-video-empty { margin-top: .85rem; }
.sc-video-empty p { color: var(--resource-muted); margin: 0 0 .45rem; }
.sc-media-feature-copy h3 { font-size: 1.08rem; font-weight: 740; margin: 0; }
.sc-media-player { aspect-ratio: 16 / 9; overflow: hidden; border-radius: 7px 7px 0 0; background: #1b252b; }
.sc-media-player :is(button, iframe) { width: 100%; height: 100%; border: 0; display: block; }
.sc-media-player button { padding: 0; position: relative; cursor: pointer; }
.sc-media-player button:focus-visible { outline-offset: -4px; }
.sc-media-player img { width: 100%; height: 100%; object-fit: cover; }
.sc-media-player button span {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  width: 3.35rem;
  height: 3.35rem;
  border: 1px solid #ffffffb0;
  border-radius: 50%;
  background: #212b34ed;
  color: #fff;
}
.sc-media-player button:hover span { background: var(--resource-accent); }
.sc-media-feature-copy { padding: 1.2rem; }
.sc-media-channels { grid-column: 1 / -1; }
.sc-media-feature-copy a, .sc-media-channels a, .sc-video-empty a { color: var(--resource-accent); font-size: .9rem; font-weight: 740; }
.sc-media-feature-copy a { display: inline-block; margin-top: .85rem; }
.sc-media-library a:hover { text-decoration: underline; text-underline-offset: .19em; }
.sc-media-library .sc-linkedin-banner:hover { text-decoration: none; }

@media (max-width: 650px) {
  .sc-media-library { grid-template-columns: minmax(0, 1fr); }
  .sc-document-link { align-items: flex-start; flex-direction: column; gap: .65rem; }
}
@media (max-width: 450px) {
  .sc-resources .sc-linkedin-banner { grid-template-columns: auto minmax(0, 1fr); }
  .sc-linkedin-badge { grid-row: span 2; }
  .sc-linkedin-action { grid-column: 2; }
}
</style>
