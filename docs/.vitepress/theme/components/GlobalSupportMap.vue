<script setup>
import { computed, ref } from 'vue'
import { worldMapCountries } from '../data/worldMapPaths.js'

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  }
})

const isSpanish = computed(() => props.locale === 'es')
const activeId = ref('')

// 本地支持办事处/合作伙伴红圈点位（中国、尼泊尔、马来西亚；后续新增只需加一行）
const localOffices = [
  { id: 'CHN', nameEn: 'China', nameEs: 'China', x: 837.5, y: 169.3, labelX: 847, labelY: 173 },
  { id: 'NPL', nameEn: 'Nepal', nameEs: 'Nepal', x: 733.6, y: 178.7, labelX: 744, labelY: 182 },
  { id: 'MYS', nameEn: 'Malaysia', nameEs: 'Malasia', x: 783.1, y: 259.3, labelX: 793, labelY: 255 }
]

// 全部已交付项目国家（统一蓝色高亮，含中国、尼泊尔、马来西亚及其他交付国）
const deliveredRegions = [
  { id: 'CHN', nameEn: 'China', nameEs: 'China' },
  { id: 'MYS', nameEn: 'Malaysia', nameEs: 'Malasia' },
  { id: 'NPL', nameEn: 'Nepal', nameEs: 'Nepal' },
  { id: 'CAN', nameEn: 'Canada', nameEs: 'Canadá' },
  { id: 'PER', nameEn: 'Peru', nameEs: 'Perú' },
  { id: 'BEL', nameEn: 'Belgium', nameEs: 'Bélgica' },
  { id: 'ARE', nameEn: 'UAE', nameEs: 'EAU' },
  { id: 'SAU', nameEn: 'Saudi Arabia', nameEs: 'Arabia Saudita' },
  { id: 'SGP', nameEn: 'Singapore', nameEs: 'Singapur', dotX: 788.3, dotY: 268.8, labelX: 797, labelY: 277 },
  { id: 'AUS', nameEn: 'Australia', nameEs: 'Australia' },
  { id: 'NZL', nameEn: 'New Zealand', nameEs: 'Nueva Zelanda' }
]

const officeIdSet = new Set(localOffices.map(r => r.id))
const deliveredIdSet = new Set(deliveredRegions.map(r => r.id))
const deliveredDots = deliveredRegions.filter(r => r.dotX != null)

const copy = computed(() => isSpanish.value
  ? {
      title: 'Presencia Global y Red de Soporte Local',
      subtitle: 'Si necesita soporte local, contáctenos para obtener soporte técnico local. Los países en azul muestran despliegues de proyectos SoilCreate y los círculos rojos indican oficinas de soporte local.',
      legendOffice: 'Oficina de soporte local',
      legendDelivered: 'Países con proyectos desplegados',
      legendGlobal: 'Soporte directo global',
      officeLabel: 'Oficinas de soporte local:',
      deliveredLabel: 'Países con proyectos desplegados:',
      cta: 'Solicitar soporte técnico local ↑',
      ariaMap: 'Mapa mundial de países con proyectos desplegados en azul y oficinas de soporte local en rojo en China, Nepal y Malasia'
    }
  : {
      title: 'Global Footprint & Local Support Network',
      subtitle: 'If you need local support, contact us to connect with our local technical support team. Countries highlighted in blue represent project deployments, with red markers indicating local support offices.',
      legendOffice: 'Local support office',
      legendDelivered: 'Project deployment countries',
      legendGlobal: 'Global factory-direct support',
      officeLabel: 'Local support offices:',
      deliveredLabel: 'Project deployment countries:',
      cta: 'Contact us for local technical support ↑',
      ariaMap: 'World map showing SoilCreate project deployment countries in blue and local support offices in red across China, Nepal, and Malaysia'
    }
)

function regionLabel(region) {
  return isSpanish.value ? region.nameEs : region.nameEn
}

function countryTooltip(country) {
  if (officeIdSet.has(country.id)) return `${country.name} — ${copy.value.legendDelivered} · ${copy.value.legendOffice}`
  if (deliveredIdSet.has(country.id)) return `${country.name} — ${copy.value.legendDelivered}`
  return ''
}
</script>

<template>
  <section id="local-support-map" class="sc-map-section" aria-labelledby="local-support-map-title">
    <div class="sc-map-head">
      <div>
        <h2 id="local-support-map-title">{{ copy.title }}</h2>
        <p>{{ copy.subtitle }}</p>
      </div>
      <a href="#contact-inquiry" class="sc-map-cta">{{ copy.cta }}</a>
    </div>

    <div class="sc-map-card">
      <div class="sc-map-canvas">
        <svg
          viewBox="0 0 1000 460"
          role="img"
          :aria-label="copy.ariaMap"
          class="sc-world-svg"
        >
          <!-- 世界各国矢量轮廓（所有项目交付国统一蓝色高亮） -->
          <g>
            <path
              v-for="country in worldMapCountries"
              :key="country.id"
              :d="country.d"
              class="sc-country"
              :class="{
                'is-delivered': deliveredIdSet.has(country.id),
                'is-hovered': activeId === country.id
              }"
              @mouseenter="deliveredIdSet.has(country.id) && (activeId = country.id)"
              @mouseleave="activeId = ''"
            >
              <title v-if="countryTooltip(country)">{{ countryTooltip(country) }}</title>
            </path>
          </g>

          <!-- 城市国家交付点位（新加坡） -->
          <g
            v-for="dot in deliveredDots"
            :key="dot.id"
            class="sc-delivered-pin"
            :class="{ 'is-hovered': activeId === dot.id }"
            @mouseenter="activeId = dot.id"
            @mouseleave="activeId = ''"
          >
            <circle :cx="dot.dotX" :cy="dot.dotY" r="7.5" class="sc-delivered-halo" />
            <circle :cx="dot.dotX" :cy="dot.dotY" r="3.6" class="sc-delivered-core" />
            <text :x="dot.labelX" :y="dot.labelY" class="sc-pin-label sc-pin-label--delivered">{{ regionLabel(dot) }}</text>
            <title>{{ regionLabel(dot) }} — {{ copy.legendDelivered }}</title>
          </g>

          <!-- 本地支持办事处红圈标注（中国、尼泊尔、马来西亚） -->
          <g
            v-for="office in localOffices"
            :key="office.id"
            class="sc-office-pin"
            :class="{ 'is-hovered': activeId === office.id }"
            @mouseenter="activeId = office.id"
            @mouseleave="activeId = ''"
          >
            <circle :cx="office.x" :cy="office.y" r="10.5" class="sc-office-halo" />
            <circle :cx="office.x" :cy="office.y" r="5" class="sc-office-core" />
            <text :x="office.labelX" :y="office.labelY" class="sc-pin-label">{{ regionLabel(office) }}</text>
            <title>{{ regionLabel(office) }} — {{ copy.legendOffice }}</title>
          </g>
        </svg>
      </div>

      <div class="sc-map-footer">
        <div class="sc-map-rows">
          <div class="sc-map-regions">
            <span class="sc-map-regions-label">{{ copy.officeLabel }}</span>
            <a
              v-for="office in localOffices"
              :key="office.id"
              href="#contact-inquiry"
              class="sc-region-pill office"
              :class="{ active: activeId === office.id }"
              @mouseenter="activeId = office.id"
              @mouseleave="activeId = ''"
            >
              <span class="sc-dot office" aria-hidden="true" />
              {{ regionLabel(office) }}
            </a>
          </div>

          <div class="sc-map-regions">
            <span class="sc-map-regions-label">{{ copy.deliveredLabel }}</span>
            <a
              v-for="region in deliveredRegions"
              :key="region.id"
              href="#contact-inquiry"
              class="sc-region-pill delivered"
              :class="{ active: activeId === region.id }"
              @mouseenter="activeId = region.id"
              @mouseleave="activeId = ''"
            >
              <span class="sc-dot delivered" aria-hidden="true" />
              {{ regionLabel(region) }}
            </a>
          </div>
        </div>

        <div class="sc-map-legend">
          <span><i class="sc-dot office" />{{ copy.legendOffice }}</span>
          <span><i class="sc-dot delivered" />{{ copy.legendDelivered }}</span>
          <span><i class="sc-dot global" />{{ copy.legendGlobal }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sc-map-section {
  margin-top: clamp(2rem, 5vw, 3.2rem);
  scroll-margin-top: clamp(4.5rem, 12vw, 7rem);
}
.sc-map-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.sc-map-head h2 {
  margin: 0 0 .45rem;
  color: var(--sc-dark);
  font-size: clamp(1.25rem, 3vw, 1.65rem);
  line-height: 1.2;
  font-weight: 780;
}
.sc-map-head p {
  margin: 0;
  max-width: 68ch;
  color: #4f636f;
  font-size: .95rem;
  line-height: 1.55;
}
.sc-map-cta {
  display: inline-flex;
  align-items: center;
  padding: .58rem 1rem;
  border-radius: 6px;
  border: 1px solid #a64225;
  color: #a64225;
  background: #fff;
  font-size: .88rem;
  font-weight: 700;
  text-decoration: none;
  max-width: 100%;
  white-space: normal;
  text-align: center;
  text-wrap: balance;
}
.sc-map-cta:hover {
  background: #a64225;
  color: #fff;
}

.sc-map-card {
  border: 1px solid #dce4e9;
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
}
.sc-map-canvas {
  background: #f7fafb;
  padding: clamp(.6rem, 2vw, 1.4rem);
}
.sc-world-svg {
  display: block;
  width: 100%;
  height: auto;
}
.sc-country {
  fill: #dde6eb;
  stroke: #ffffff;
  stroke-width: 0.55;
  transition: fill .18s ease;
}
.sc-country.is-delivered {
  fill: #366899;
  stroke: #eef5fc;
  stroke-width: 0.65;
  cursor: pointer;
}
.sc-country.is-delivered:hover,
.sc-country.is-delivered.is-hovered {
  fill: #254d75;
}

.sc-office-pin,
.sc-delivered-pin { cursor: pointer; }
.sc-office-halo {
  fill: rgba(217, 56, 41, 0.24);
  transition: fill .18s ease;
}
.sc-office-pin.is-hovered .sc-office-halo {
  fill: rgba(217, 56, 41, 0.42);
}
.sc-office-core {
  fill: #d93829;
  stroke: #ffffff;
  stroke-width: 1.6;
}
.sc-delivered-halo {
  fill: rgba(54, 104, 153, 0.22);
  transition: fill .18s ease;
}
.sc-delivered-pin.is-hovered .sc-delivered-halo {
  fill: rgba(54, 104, 153, 0.38);
}
.sc-delivered-core {
  fill: #366899;
  stroke: #ffffff;
  stroke-width: 1.3;
}
.sc-pin-label {
  font-size: 10.5px;
  font-weight: 700;
  fill: #1f2f38;
  paint-order: stroke;
  stroke: rgba(255, 255, 255, 0.94);
  stroke-width: 3px;
  stroke-linejoin: round;
}
.sc-pin-label--delivered {
  fill: #254d75;
  font-size: 10px;
}

.sc-map-footer {
  display: flex;
  flex-direction: column;
  gap: .85rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid #e4ecef;
  background: #fff;
}
.sc-map-rows {
  display: flex;
  flex-direction: column;
  gap: .6rem;
}
.sc-map-regions {
  display: flex;
  align-items: center;
  gap: .45rem;
  flex-wrap: wrap;
}
.sc-map-regions-label {
  font-size: .83rem;
  font-weight: 650;
  color: #364954;
  margin-right: .15rem;
}
.sc-region-pill {
  display: inline-flex;
  align-items: center;
  gap: .36rem;
  padding: .22rem .66rem;
  border-radius: 999px;
  font-size: .8rem;
  font-weight: 650;
  text-decoration: none;
  transition: background .15s ease, border-color .15s ease;
}
.sc-region-pill.office {
  border: 1px solid #f0c2bd;
  background: #fff3f2;
  color: #b42318;
}
.sc-region-pill.office:hover,
.sc-region-pill.office.active {
  background: #fde3e0;
  border-color: #d93829;
}
.sc-region-pill.delivered {
  border: 1px solid #b8cde2;
  background: #eef5fc;
  color: #254d75;
}
.sc-region-pill.delivered:hover,
.sc-region-pill.delivered.active {
  background: #dceaf7;
  border-color: #366899;
}

.sc-map-legend {
  display: flex;
  align-items: center;
  gap: .65rem 1.15rem;
  flex-wrap: wrap;
  padding-top: .7rem;
  border-top: 1px solid #eef3f6;
  font-size: .79rem;
  color: #566a76;
}
.sc-map-legend span {
  display: inline-flex;
  align-items: center;
  gap: .38rem;
}
.sc-dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.sc-dot.office { background: #d93829; }
.sc-dot.delivered { background: #366899; }
.sc-dot.global { background: #cfdce3; border: 1px solid #b5c6cf; }
</style>
