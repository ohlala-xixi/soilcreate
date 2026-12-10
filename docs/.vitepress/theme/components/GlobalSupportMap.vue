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

// 授权区域本地支持国家（陶土红点亮；后续新增只需加一行）
const partnerRegions = [
  { id: 'MYS', nameEn: 'Malaysia', nameEs: 'Malasia', x: 783.1, y: 259.3, labelX: 792, labelY: 255 },
  { id: 'NPL', nameEn: 'Nepal', nameEs: 'Nepal', x: 733.6, y: 178.7, labelX: 744, labelY: 182 }
]

// 已交付项目/使用过 SoilCreate 产品的国家（深青绿点亮；后续新增只需加一行）
const deliveredRegions = [
  { id: 'CAN', nameEn: 'Canada', nameEs: 'Canadá' },
  { id: 'PER', nameEn: 'Peru', nameEs: 'Perú' },
  { id: 'BEL', nameEn: 'Belgium', nameEs: 'Bélgica' },
  { id: 'ARE', nameEn: 'UAE', nameEs: 'EAU' },
  { id: 'SAU', nameEn: 'Saudi Arabia', nameEs: 'Arabia Saudita' },
  { id: 'SGP', nameEn: 'Singapore', nameEs: 'Singapur', dotX: 788.3, dotY: 268.8, labelX: 797, labelY: 277 },
  { id: 'AUS', nameEn: 'Australia', nameEs: 'Australia' },
  { id: 'NZL', nameEn: 'New Zealand', nameEs: 'Nueva Zelanda' }
]

const partnerIdSet = new Set(partnerRegions.map(r => r.id))
const deliveredIdSet = new Set(deliveredRegions.map(r => r.id))
const deliveredDots = deliveredRegions.filter(r => r.dotX != null)

const copy = computed(() => isSpanish.value
  ? {
      title: 'Presencia Global y Red de Soporte Local',
      subtitle: 'Si necesita soporte local, contáctenos para obtener soporte técnico local. Destacamos nuestros países con socios locales autorizados y los mercados donde los equipos SoilCreate ya operan en proyectos reales.',
      legendPartner: 'Socio local autorizado',
      legendDelivered: 'Países con proyectos entregados',
      legendHq: 'Sede central (Shanghái)',
      legendGlobal: 'Soporte directo global',
      partnerLabel: 'Soporte local autorizado:',
      deliveredLabel: 'Países con equipos desplegados:',
      cta: 'Solicitar soporte técnico local ↑',
      ariaMap: 'Mapa mundial de socios locales autorizados y países con proyectos entregados de SoilCreate'
    }
  : {
      title: 'Global Footprint & Local Support Network',
      subtitle: 'If you need local support, contact us to connect with our local technical support team. Highlighted below are our authorized local partner regions and countries where SoilCreate instruments have been deployed.',
      legendPartner: 'Authorized local partner',
      legendDelivered: 'Delivered project countries',
      legendHq: 'Headquarters (Shanghai)',
      legendGlobal: 'Global factory-direct support',
      partnerLabel: 'Local partner support:',
      deliveredLabel: 'Deployed project countries:',
      cta: 'Contact us for local technical support ↑',
      ariaMap: 'World map showing SoilCreate authorized local partner regions and delivered project countries'
    }
)

function regionLabel(region) {
  return isSpanish.value ? region.nameEs : region.nameEn
}

function countryTooltip(country) {
  if (partnerIdSet.has(country.id)) return `${country.name} — ${copy.value.legendPartner}`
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
          <!-- 世界各国矢量轮廓 -->
          <g>
            <path
              v-for="country in worldMapCountries"
              :key="country.id"
              :d="country.d"
              class="sc-country"
              :class="{
                'is-partner': partnerIdSet.has(country.id),
                'is-delivered': !partnerIdSet.has(country.id) && deliveredIdSet.has(country.id),
                'is-hovered': activeId === country.id
              }"
              @mouseenter="(partnerIdSet.has(country.id) || deliveredIdSet.has(country.id)) && (activeId = country.id)"
              @mouseleave="activeId = ''"
            >
              <title v-if="countryTooltip(country)">{{ countryTooltip(country) }}</title>
            </path>
          </g>

          <!-- 总部点位（上海） -->
          <g class="sc-hq-pin">
            <circle cx="837.5" cy="169.3" r="3.4" fill="#24343e" stroke="#fff" stroke-width="1.2" />
          </g>

          <!-- 城市国家交付点位（如新加坡） -->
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

          <!-- 授权本地支持国家标记与标签（马来西亚、尼泊尔） -->
          <g
            v-for="region in partnerRegions"
            :key="region.id"
            class="sc-partner-pin"
            :class="{ 'is-hovered': activeId === region.id }"
            @mouseenter="activeId = region.id"
            @mouseleave="activeId = ''"
          >
            <circle :cx="region.x" :cy="region.y" r="10" class="sc-pin-halo" />
            <circle :cx="region.x" :cy="region.y" r="4.5" class="sc-pin-core" />
            <text :x="region.labelX" :y="region.labelY" class="sc-pin-label">{{ regionLabel(region) }}</text>
            <title>{{ regionLabel(region) }} — {{ copy.legendPartner }}</title>
          </g>
        </svg>
      </div>

      <div class="sc-map-footer">
        <div class="sc-map-rows">
          <div class="sc-map-regions">
            <span class="sc-map-regions-label">{{ copy.partnerLabel }}</span>
            <a
              v-for="region in partnerRegions"
              :key="region.id"
              href="#contact-inquiry"
              class="sc-region-pill partner"
              :class="{ active: activeId === region.id }"
              @mouseenter="activeId = region.id"
              @mouseleave="activeId = ''"
            >
              <span class="sc-dot partner" aria-hidden="true" />
              {{ regionLabel(region) }}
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
          <span><i class="sc-dot partner" />{{ copy.legendPartner }}</span>
          <span><i class="sc-dot delivered" />{{ copy.legendDelivered }}</span>
          <span><i class="sc-dot hq" />{{ copy.legendHq }}</span>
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
  white-space: nowrap;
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
.sc-country.is-partner {
  fill: #c45229;
  stroke: #fff3ee;
  stroke-width: 0.7;
  cursor: pointer;
}
.sc-country.is-partner:hover,
.sc-country.is-partner.is-hovered {
  fill: #9c3b1a;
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

.sc-partner-pin,
.sc-delivered-pin { cursor: pointer; }
.sc-pin-halo {
  fill: rgba(196, 82, 41, 0.22);
  transition: fill .18s ease;
}
.sc-partner-pin.is-hovered .sc-pin-halo {
  fill: rgba(196, 82, 41, 0.36);
}
.sc-pin-core {
  fill: #b9441f;
  stroke: #ffffff;
  stroke-width: 1.5;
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
.sc-region-pill.partner {
  border: 1px solid #ecc6b8;
  background: #fff5f0;
  color: #8f3518;
}
.sc-region-pill.partner:hover,
.sc-region-pill.partner.active {
  background: #fbe6dc;
  border-color: #c45229;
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
.sc-dot.partner { background: #c45229; }
.sc-dot.delivered { background: #366899; }
.sc-dot.hq { background: #24343e; }
.sc-dot.global { background: #cfdce3; border: 1px solid #b5c6cf; }
</style>
