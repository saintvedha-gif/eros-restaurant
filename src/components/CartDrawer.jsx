import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatCOP, buildWhatsAppMessage, buildWhatsAppUrl } from '../lib/format'
import { RESTAURANT_CONFIG } from '../data/config'

export default function CartDrawer() {
  const {
    items,
    increment,
    decrement,
    removeItem,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart()

  function handleWhatsAppOrder() {
    const message = buildWhatsAppMessage({
      restaurantName: RESTAURANT_CONFIG.name,
      items,
      total: totalPrice,
    })
    const url = buildWhatsAppUrl({
      phoneNumber: RESTAURANT_CONFIG.whatsappNumber,
      message,
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ink shadow-2xl"
            role="dialog"
            aria-label="Tu pedido"
          >
            <header className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
              <h2 className="font-display text-xl text-cream">Tu pedido</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Cerrar carrito"
                className="rounded-full p-2 text-cream/60 transition hover:bg-cream/10 hover:text-cream"
              >
                <X size={20} />
              </button>
            </header>

            <div className="ticket-edge h-px w-full" />

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag className="text-cream/30" size={40} />
                <p className="text-cream/60">
                  Aún no has agregado productos. Explora el menú y elige lo que
                  se te antoje.
                </p>
              </div>
            ) : (
              <div className="slim-scroll flex-1 overflow-y-auto px-5 py-4">
                <ul className="flex flex-col gap-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3 border-b border-dashed border-cream/10 pb-4 last:border-none"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-cream">
                            {item.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Eliminar ${item.name}`}
                            className="text-cream/40 transition hover:text-wine-bright"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-cream/15 p-0.5">
                            <button
                              type="button"
                              aria-label="Disminuir cantidad"
                              onClick={() => decrement(item.id)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-cream/70 hover:bg-cream/10"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-5 text-center text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Aumentar cantidad"
                              onClick={() => increment(item.id)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-cream/70 hover:bg-cream/10"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="price-tag text-sm text-gold">
                            {formatCOP(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {items.length > 0 && (
              <footer className="border-t border-cream/10 px-5 py-4">
                <div className="ticket-edge h-px w-full mb-4" />
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-display text-lg text-cream">Total</span>
                  <span className="price-tag text-xl font-semibold text-gold">
                    {formatCOP(totalPrice)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ember py-3.5 text-sm font-semibold text-cream shadow-lg shadow-ember/20 transition active:scale-[0.98]"
                >
                  Pedir por WhatsApp
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
