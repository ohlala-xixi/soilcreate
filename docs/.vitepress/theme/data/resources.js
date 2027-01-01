import { inclinometerModelCodes } from './inclinometerSpecifications.js'

export const resourceRoute = (locale, page = 'downloads') => `${locale === 'es' ? '/es' : ''}/${page}/`

export const mediaPageNames = { en: 'Media & Video', es: 'Medios y videos' }

function pdfDetails(locale, pages, bytes) {
  const isSpanish = locale === 'es'
  const megabytes = bytes >= 1_000_000
  const amount = new Intl.NumberFormat(isSpanish ? 'es-ES' : 'en-US', {
    maximumFractionDigits: megabytes ? 1 : 0,
    minimumFractionDigits: megabytes ? 1 : 0
  }).format(bytes / (megabytes ? 1_000_000 : 1_000))
  const pageWord = pages === 1 ? (isSpanish ? 'página' : 'page') : (isSpanish ? 'páginas' : 'pages')
  return `PDF · ${isSpanish ? 'En inglés' : 'English'} · ${pages} ${pageWord} · ${amount} ${megabytes ? 'MB' : 'KB'}`
}

function pdfResource({ href, name, spanishName = name, pages, bytes, download, description }) {
  const title = `SoilCreate - ${name}`
  return {
    href,
    filename: `${title}.pdf`,
    description,
    en: { title, details: pdfDetails('en', pages, bytes), download: download?.en },
    es: { title: `SoilCreate - ${spanishName}`, details: pdfDetails('es', pages, bytes), download: download?.es }
  }
}

export const inclinometerBrochure = pdfResource({
  href: '/specs/soilcreate-inclinometer-product-brochure.pdf',
  name: 'Inclinometer - Brochure',
  spanishName: 'Inclinómetros - Folleto',
  pages: 16,
  bytes: 55_368_820,
  download: { en: 'Download Inclinometer Brochure', es: 'Descargar folleto de inclinómetros (PDF en inglés)' },
  description: {
    en: 'Product overviews, specifications and application examples across the inclinometer range.',
    es: 'Descripción de los equipos, especificaciones y ejemplos de aplicación de la gama de inclinómetros.'
  }
})

export const inclinometerSelectionGuide = pdfResource({
  href: '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf',
  name: 'Inclinometer - Specifications & Selection Guide',
  spanishName: 'Inclinómetros - Especificaciones y guía de selección',
  pages: 4,
  bytes: 5_885_854,
  download: { en: 'Download Inclinometer Selection Guide', es: 'Descargar guía de inclinómetros (PDF en inglés)' },
  description: {
    en: 'Compare the sliding, flexible and in-place models and choose a configuration for your project.',
    es: 'Compare los modelos deslizantes, flexibles y fijos y elija una configuración para su proyecto.'
  }
})

export const monitoringSelectionManual = pdfResource({
  href: '/specs/monitoring-product-selection-manual.pdf',
  name: 'Monitoring Products - Selection Manual',
  spanishName: 'Productos de monitoreo - Manual de selección',
  pages: 17,
  bytes: 26_233_086,
  description: {
    en: 'Browse SoilCreate’s broader range of geotechnical monitoring instruments.',
    es: 'Consulte la gama de instrumentos SoilCreate para el monitoreo geotécnico.'
  }
})

export const productDocuments = [inclinometerBrochure, inclinometerSelectionGuide, monitoringSelectionManual]

export const protocolDocuments = [
  pdfResource({
    href: '/specs/soilcreate-inclinometer-rs485-proprietary-protocol.pdf?v=20261203',
    name: 'Inclinometer - RS-485 Proprietary Protocol',
    spanishName: 'Inclinómetros - Protocolo propietario RS-485',
    pages: 4,
    bytes: 45_793,
    description: {
      en: 'Addressing, commands and responses for SoilCreate inclinometer systems that use the proprietary RS-485 protocol.',
      es: 'Direcciones, comandos y respuestas para sistemas de inclinómetros SoilCreate que usan el protocolo propietario RS-485.'
    }
  }),
  pdfResource({
    href: '/specs/soilcreate-inclinometer-modbus-rtu-protocol.pdf?v=20261203',
    name: 'Inclinometer - Modbus RTU Protocol',
    spanishName: 'Inclinómetros - Protocolo Modbus RTU',
    pages: 4,
    bytes: 48_409,
    description: {
      en: 'Supported functions and registers for integrating SoilCreate inclinometer systems that use Modbus RTU.',
      es: 'Funciones y registros admitidos para integrar sistemas de inclinómetros SoilCreate que usan Modbus RTU.'
    }
  })
]

const { slidingA, slidingB, flexibleStandard } = inclinometerModelCodes

export const userManuals = {
  'sliding-inclinometer': pdfResource({
    href: '/specs/soilcreate-sliding-inclinometer-scis-si-01-a-scis-si-01-b-user-manual.pdf',
    name: `Sliding Inclinometer - ${slidingA} & ${slidingB} - User Manual`,
    pages: 14,
    bytes: 3_460_392,
    description: {
      en: 'Set up the Android app, connect the instrument and record a survey.',
      es: 'Configure la aplicación Android, conecte el instrumento y registre una medición.'
    }
  }),
  'sliding-inclinometer-csv-guide': pdfResource({
    href: '/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf',
    name: `Sliding Inclinometer - ${slidingA} & ${slidingB} - Raw CSV Data Guide`,
    spanishName: `Inclinómetro deslizante - ${slidingA} y ${slidingB} - Guía de datos CSV`,
    pages: 1,
    bytes: 272_193,
    description: {
      en: 'Column-by-column reference for A0/A180, B0/B180, checksum (A0+A180), Profile, ProfileK, and 2× N_Profile.',
      es: 'Referencia columna por columna para A0/A180, B0/B180, checksum (A0+A180), Profile, ProfileK y N_Profile.'
    }
  }),
  'flexible-inclinometer': pdfResource({
    href: '/specs/soilcreate-flexible-inclinometer-scis-fi-02-user-manual.pdf',
    name: `Flexible Inclinometer - ${flexibleStandard} - User Manual`,
    pages: 4,
    bytes: 900_392,
    description: {
      en: 'Review installation, instrument assembly and field operation.',
      es: 'Consulte la instalación, el montaje del instrumento y su operación en campo.'
    }
  })
}

export const mediaChannels = {
  youtube: 'https://www.youtube.com/channel/UC80anTRbKJSR3-jUU0fbX9g/videos',
  linkedIn: 'https://www.linkedin.com/company/109888328'
}

// Only list official videos that match the section. Keep other uploads on YouTube.
export const youtubeVideos = {
  'how-to-videos': [
    {
      id: 'rdYCyIqKbcc',
      enquiry: true,
      image: '/images/products/smartwinch-inclinometer/smartwinch-inclinometer.webp?v=20261203',
      title: {
        en: 'SmartWinch Inclinometer',
        es: 'Inclinómetro SmartWinch'
      }
    },
    {
      id: '-ypcJ9JsWag',
      product: 'in-place-inclinometer',
      image: '/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg',
      title: {
        en: 'In-Place Inclinometer (IPI)',
        es: 'Inclinómetro fijo (IPI)'
      }
    },
    {
      id: 'Sx-G2AxnhAs',
      product: 'sliding-inclinometer',
      image: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
      title: {
        en: 'Sliding Inclinometer',
        es: 'Inclinómetro deslizante'
      },
      topic: 'videoIntroduction'
    },
    {
      id: 'ivXj3ZMVCQA',
      product: 'flexible-inclinometer',
      image: '/images/products/flexible-inclinometer/flexible-inclinometer.jpg',
      title: {
        en: 'Flexible Inclinometer',
        es: 'Inclinómetro flexible'
      }
    }
  ],
  'software-demos': [
    {
      id: 'cQxrU-rrlfY',
      product: 'sliding-inclinometer',
      image: '/images/tools/sliding-inclinometer-analyzer-preview.jpg',
      title: {
        en: 'Sliding Inclinometer Data Analyzer V2.0',
        es: 'Analizador de Datos de Inclinómetro Deslizante V2.0'
      },
      topic: 'videoSlidingInclinometer'
    },
    {
      id: '9vxMiAKMZOc',
      image: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
      title: {
        en: 'Mobile App Demo',
        es: 'Demostración de la aplicación móvil'
      },
      topic: 'videoSlidingInclinometer'
    },
    {
      id: '41aI6sIlqJ4',
      image: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
      title: {
        en: 'Monitoring Platform Demo',
        es: 'Demostración de la plataforma de monitoreo'
      },
      topic: 'videoSlidingInclinometer'
    }
  ],
  'company-product-videos': []
}
