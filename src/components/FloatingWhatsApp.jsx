import { MessageCircle } from 'lucide-react'
import { RESTAURANT_CONFIG } from '../data/config'
import { useCart } from '../context/CartContext'

export default function FloatingWhatsApp() {
  const { totalItems } = useCart()

  // Si hay items en el carrito, el botón flotante prioriza abrir el carrito
  // (para completar el pedido), en vez de un chat directo sin contexto.
  const { setIsCartOpen } = useCart()

  function handleClick() {
    if (totalItems > 0) {
      setIsCartOpen(true)
      return
    }
    const url = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-ember text-cream shadow-xl shadow-ember/30 transition hover:scale-105 active:scale-95 sm:hidden"
    >
      <MessageCircle size={26} />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-void">
          {totalItems}
        </span>
      )}
    </button>
  )
}
