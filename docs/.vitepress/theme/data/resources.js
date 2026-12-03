import { inclinometerModelCodes, inclinometerSelectionGuide } from './inclinometerSpecifications.js'

export const resourceRoute = (locale, page = 'downloads') => `${locale === 'es' ? '/es' : ''}/${page}/`

export const inclinometerBrochure = {
  href: '/specs/soilcreate-inclinometer-product-brochure.pdf',
  en: {
    title: 'SoilCreate Inclinometer Brochure',
    download: 'Download Inclinometer Brochure',
    details: 'PDF · English · 16 pages · 55.4 MB'
  },
  es: {
    title: 'Folleto de inclinómetros SoilCreate',
    download: 'Descargar folleto de inclinómetros (PDF en inglés)',
    details: 'PDF · En inglés · 16 páginas · 55,4 MB'
  }
}

export const productDocuments = [
  {
    ...inclinometerBrochure,
    description: {
      en: 'Product overviews, specifications and application examples across the inclinometer range.',
      es: 'Descripción de los equipos, especificaciones y ejemplos de aplicación de la gama de inclinómetros.'
    }
  },
  {
    ...inclinometerSelectionGuide,
    description: {
      en: 'Compare the sliding, flexible and in-place models and choose a configuration for your project.',
      es: 'Compare los modelos deslizantes, flexibles y fijos y elija una configuración para su proyecto.'
    }
  },
  {
    href: '/specs/monitoring-product-selection-manual.pdf',
    en: { title: 'Monitoring Product Selection Manual', details: 'PDF · 17 pages · 26.2 MB' },
    es: { title: 'Manual de selección de productos de monitoreo', details: 'PDF · 17 páginas · 26,2 MB' },
    description: {
      en: 'Browse SoilCreate’s broader range of geotechnical monitoring instruments.',
      es: 'Consulte la gama de instrumentos SoilCreate para el monitoreo geotécnico.'
    }
  }
]

export const protocolDocuments = [
  {
    href: '/specs/ipi-fi-rs485-proprietary-protocol.pdf',
    en: { title: 'Inclinometer RS-485 Proprietary Protocol', details: 'PDF · English · 4 pages' },
    es: { title: 'Protocolo propietario RS-485 para inclinómetros', details: 'PDF · En inglés · 4 páginas' },
    description: {
      en: 'Addressing, commands and responses for compatible flexible and in-place instruments.',
      es: 'Direcciones, comandos y respuestas para inclinómetros flexibles y fijos compatibles.'
    }
  },
  {
    href: '/specs/ipi-fi-modbus-protocol.pdf',
    en: { title: 'Flexible Inclinometer Modbus RTU Protocol', details: 'PDF · English · 4 pages' },
    es: { title: 'Protocolo Modbus RTU del inclinómetro flexible', details: 'PDF · En inglés · 4 páginas' },
    description: {
      en: 'Supported functions and registers for integrating a compatible logger.',
      es: 'Funciones y registros admitidos para integrar un registrador compatible.'
    }
  }
]

const { slidingA, slidingB, flexibleStandard } = inclinometerModelCodes
const slidingManualTitle = `SoilCreate - Sliding Inclinometer - ${slidingA} & ${slidingB} - User Manual`
const flexibleManualTitle = `SoilCreate - Flexible Inclinometer - ${flexibleStandard} - User Manual`

export const userManuals = {
  'sliding-inclinometer': {
    href: '/specs/soilcreate-sliding-inclinometer-scis-si-01-a-scis-si-01-b-user-manual.pdf',
    filename: `${slidingManualTitle}.pdf`,
    en: { title: slidingManualTitle, details: 'PDF · English · 14 pages' },
    es: { title: slidingManualTitle, details: 'PDF · En inglés · 14 páginas' },
    description: {
      en: 'Set up the Android app, connect the instrument and record a survey.',
      es: 'Configure la aplicación Android, conecte el instrumento y registre una medición.'
    }
  },
  'flexible-inclinometer': {
    href: '/specs/soilcreate-flexible-inclinometer-scis-fi-02-user-manual.pdf',
    filename: `${flexibleManualTitle}.pdf`,
    en: { title: flexibleManualTitle, details: 'PDF · English · 4 pages' },
    es: { title: flexibleManualTitle, details: 'PDF · En inglés · 4 páginas' },
    description: {
      en: 'Review installation, instrument assembly and field operation.',
      es: 'Consulte la instalación, el montaje del instrumento y su operación en campo.'
    }
  }
}

export const mediaChannels = {
  youtube: 'https://www.youtube.com/channel/UC80anTRbKJSR3-jUU0fbX9g/videos',
  linkedIn: 'https://www.linkedin.com/company/109888328'
}

export const youtubeVideos = [
  {
    id: 'c9rvUU3LFIA',
    title: 'From Signal Relays to Human Airlifts: How Heavy-Duty Drones Are Disrupting Emergency Rescue',
    thumbnail: 'https://i.ytimg.com/vi/c9rvUU3LFIA/hqdefault.jpg'
  }
]
