<script setup>
defineProps({
  locale: { type: String, default: 'en' },
  inclinometer: { type: Boolean, default: true }
})

const benefits = [
  {
    icon: 'Factory',
    en: ['Factory direct', 'Discuss probe length, cable length and connectors with the team that builds your instruments.'],
    es: ['Directo de fábrica', 'Consulte la longitud de la sonda y del cable y el tipo de conector con el equipo que fabrica sus instrumentos.'],
    general: {
      en: 'Discuss installation, cabling and connections directly with our factory team.',
      es: 'Consulte la instalación, el cableado y las conexiones con nuestro equipo de fábrica.'
    }
  },
  {
    icon: 'Gauge',
    en: ['Calibration records', 'Ask for the calibration record for your instrument’s serial number before shipment.'],
    es: ['Registros de calibración', 'Solicite el registro de calibración correspondiente al número de serie de su instrumento antes del envío.'],
    general: {
      en: 'Ask which calibration records and test reports are available for your model.',
      es: 'Pregunte por los registros de calibración e informes de ensayo disponibles para su modelo.'
    }
  },
  {
    icon: 'Truck',
    en: ['Stock & dispatch', 'Send your model, quantity and destination. We’ll confirm stock and the earliest dispatch date.'],
    es: ['Stock y envío', 'Indique el modelo, la cantidad y el destino. Le confirmaremos la disponibilidad y la fecha de envío más próxima.']
  },
  {
    icon: 'PackageCheck',
    en: ['Protective packing', 'Foam lining and air cushions keep the reel and probe from shifting in transit.'],
    es: ['Embalaje protector', 'La espuma y los cojines de aire evitan que el carrete y la sonda se desplacen durante el transporte.'],
    general: {
      en: 'Tell us how your equipment will travel so we can confirm the packing for your shipment.',
      es: 'Indique el medio de transporte para que podamos confirmar el embalaje del equipo.'
    }
  }
]

const photos = [
  {
    src: '/images/factory/electronics-assembly.jpg',
    en: ['Electronics assembly', 'Open electronics enclosures on the assembly bench'],
    es: ['Montaje electrónico', 'Cajas abiertas con placas electrónicas en el banco de montaje']
  },
  {
    src: '/images/home/inclinometer-calibration-bench.jpg',
    en: ['Calibration bench', 'Red inclinometer fixture and yellow controller on the workbench'],
    es: ['Banco de calibración', 'Soporte rojo del inclinómetro y controlador amarillo en el banco de trabajo']
  },
  {
    src: '/images/home/sliding-inclinometer-foam-packaging.jpg',
    en: ['Packing for shipment', 'A blue reel protected inside its shipping carton'],
    es: ['Embalaje para el envío', 'Carrete azul protegido dentro de su caja de envío']
  },
  {
    src: '/images/factory/ipi-field-installation.jpg',
    en: ['In-place inclinometer installation', 'Crew fitting an in-place inclinometer at the borehole'],
    es: ['Instalación del inclinómetro fijo', 'Técnicos instalando un inclinómetro fijo en un sondeo']
  }
]
</script>

<template>
  <section class="factory" aria-labelledby="factory-title">
    <div>
      <h2 id="factory-title">{{ locale === 'es' ? 'De la fábrica a la obra' : 'From factory to field' }}</h2>
      <ul>
        <li v-for="item in benefits" :key="item.icon">
          <img :src="'/images/factory/' + item.icon + '.svg'" alt="" width="26" height="26" loading="lazy">
          <div>
            <h3>{{ item[locale][0] }}</h3>
            <p>{{ !inclinometer && item.general ? item.general[locale] : item[locale][1] }}</p>
          </div>
        </li>
      </ul>
    </div>
    <div class="factory-photos">
      <figure v-for="photo in photos" :key="photo.src">
        <img :src="photo.src" :alt="photo[locale][1]" loading="lazy" decoding="async">
        <figcaption>{{ photo[locale][0] }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.factory {
  display: grid;
  grid-template-columns: minmax(0,1fr) minmax(0,1.12fr);
  gap: 4.6%;
  align-items: center;
  padding-top: clamp(2rem,5vw,3.2rem);
  color: #293a42;
  font-family: Arial, sans-serif;
}
.factory h2 {
  display: flex;
  align-items: center;
  gap: 18px;
  margin: 0 0 30px;
  font-size: 30px;
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -.04em;
  scroll-margin-top: 110px;
}
.factory h2::after { content: ''; width: 43px; height: 3px; background: #db602f; }
.factory ul { list-style: none; padding: 0; margin: 0; }
.factory li { display: flex; align-items: flex-start; gap: 16px; padding: 20px 0; border-top: 1px solid #e5eaec; }
.factory li:first-child { border: 0; padding-top: 0; }
.factory li:last-child { padding-bottom: 0; }
.factory li img { margin-top: 1px; flex-shrink: 0; }
.factory h3 { font-size: 17px; line-height: 1.2; font-weight: 700; letter-spacing: -.015em; margin: 0 0 4px; }
.factory p { margin: 0; color: #4f6372; font-size: 15px; line-height: 1.46; text-wrap: pretty; }
.factory-photos {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  grid-template-rows: repeat(2,minmax(0,1fr));
  gap: 15px;
  height: clamp(458px,38vw,500px);
}
.factory figure { margin: 0; display: flex; flex-direction: column; min-height: 0; }
.factory figure img { width: 100%; height: 0; flex: 1; min-height: 0; border-radius: 6px; object-fit: cover; display: block; }
.factory figure:first-child img { object-position: 50% 62%; }
.factory figure:nth-child(2) img { object-position: 50% 42%; }
.factory figure:nth-child(3) img { object-position: 50% 45%; }
.factory figure:last-child img { object-position: 50% 36%; }
.factory figcaption { font-size: 13px; line-height: 1.35; color: #4c6170; margin-top: 7px; }
@media (max-width: 970px) {
  .factory { display: block; }
  .factory h2 { font-size: 24px; margin-bottom: 18px; }
  .factory p { font-size: 14px; }
  .factory li { gap: 12px; padding: 12px 0; }
  .factory h3 { font-size: 16px; }
  .factory-photos { margin-top: 24px; height: auto; gap: 14px 12px; grid-template-rows: auto auto; }
  .factory figure img { flex: none; height: clamp(136px,45vw,250px); }
  .factory figure:last-child img { object-position: 50% 28%; }
  .factory figcaption { font-size: 12px; }
}
</style>
