export function formatCOP(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)
}

const PRODUCT_EMOJI_FALLBACK = '🍽️'

export function buildWhatsAppMessage({ restaurantName, items, total }) {
  const lines = items.map((item) => {
    const lineTotal = formatCOP(item.price * item.quantity)
    return `${PRODUCT_EMOJI_FALLBACK} ${item.name} x${item.quantity} — ${lineTotal}`
  })

  const message = [
    `Hola, ${restaurantName} 👋`,
    '',
    'Quiero realizar el siguiente pedido:',
    '',
    ...lines,
    '',
    `💰 Total: ${formatCOP(total)}`,
    '',
    'Gracias.',
  ].join('\n')

  return message
}

export function buildWhatsAppUrl({ phoneNumber, message }) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encoded}`
}
