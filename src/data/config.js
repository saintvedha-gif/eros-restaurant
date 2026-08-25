// ============================================================
// CONFIGURACIÓN DEL RESTAURANTE
// Reemplaza estos placeholders por los datos reales del cliente.
// ============================================================

export const RESTAURANT_CONFIG = {
  name: 'Eros Restaurant',
  tagline: 'El sabor que convierte cada momento en algo especial.',
  description:
    'En Eros Restaurant creemos que una buena comida no solo alimenta, también crea momentos. Trabajamos cada día para ofrecer preparaciones deliciosas, frescas y hechas con dedicación.',

  // ⚠️ PLACEHOLDER — reemplazar con el número real (formato internacional, sin +, sin espacios)
  // Ejemplo real: '573001234567'
  whatsappNumber: 'WHATSAPP_NUMBER',

  // ⚠️ PLACEHOLDER
  phone: '3161551713',
  // ⚠️ PLACEHOLDER
  address: 'Av. 4 #7a-96, Barrio Chapinero, Cúcuta, Norte de Santander',

  // ⚠️ PLACEHOLDER — usado para el botón "Cómo llegar"
  googleMapsUrl: 'https://www.google.com/maps/place/Eros+Restaurant/@7.9121737,-72.5183797,16.75z/data=!4m6!3m5!1s0x8e664500027db0a7:0x9396b8907d627f6a!8m2!3d7.9124828!4d-72.5162493!16s%2Fg%2F11x00vg_sp?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D',

  // ⚠️ PLACEHOLDER — coordenadas para embed de mapa (si se agrega después)
  coordinates: { lat: 0, lng: 0 },

  social: {
    // ⚠️ PLACEHOLDERS
    instagram: 'INSTAGRAM_URL',
    facebook: 'FACEBOOK_URL',
  },
}

// ============================================================
// HORARIOS
// dayOfWeek: 0 = domingo ... 6 = sábado. Si "days" se omite, aplica todos los días.
// Las horas están en formato 24h "HH:MM".
// ============================================================

export const SCHEDULE = {
  breakfast: {
    key: 'breakfast',
    label: 'Desayunos',
    emoji: '🥞',
    start: '07:00',
    end: '11:00',
    days: [0, 1, 2, 3, 4, 5, 6],
  },
  lunch: {
    key: 'lunch',
    label: 'Almuerzos',
    emoji: '🍛',
    start: '11:30',
    end: '16:00',
    days: [0, 1, 2, 3, 4, 5, 6],
  },
  fastFood: {
    key: 'fastFood',
    label: 'Comidas rápidas',
    emoji: '🍔',
    start: '18:00',
    end: '22:00',
    days: [0, 1, 2, 3, 4, 5, 6],
  },
}

export const SCHEDULE_ORDER = ['breakfast', 'lunch', 'fastFood']
