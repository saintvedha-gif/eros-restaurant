import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SCHEDULE, SCHEDULE_ORDER } from '../data/config'
import { getProductsByCategory } from '../data/products'
import { useSchedule } from '../hooks/useSchedule'
import ProductCard from '../components/ProductCard'

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(SCHEDULE_ORDER[0])
  const { services } = useSchedule()
  const products = getProductsByCategory(activeCategory)

  return (
    <section id="menu" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          Nuestro menú
        </h2>
        <p className="mt-2 max-w-lg text-cream/60">
          Elige una categoría y arma tu pedido. Todo se agrega a un mismo
          carrito.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {SCHEDULE_ORDER.map((key) => {
            const svc = SCHEDULE[key]
            const status = services.find((s) => s.key === key)
            const isActiveTab = activeCategory === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`flex flex-col items-start gap-1 rounded-2xl border px-5 py-4 text-left transition-all ${
                  isActiveTab
                    ? 'border-gold bg-gold/10'
                    : 'border-cream/10 bg-ink hover:border-cream/25'
                }`}
              >
                <span className="flex items-center gap-2 font-display text-lg text-cream">
                  <span className="text-xl">{svc.emoji}</span>
                  {svc.label}
                </span>
                <span className="price-tag text-xs text-cream/50">
                  {status?.startLabel} – {status?.endLabel}
                </span>
                {status?.isActive && (
                  <span className="text-xs font-semibold text-ember">
                    🟢 Disponible ahora
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products.length === 0 ? (
              <p className="col-span-full text-cream/50">
                Pronto agregaremos productos a esta categoría.
              </p>
            ) : (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
