import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatCOP } from '../lib/format'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  function handleAdd() {
    for (let i = 0; i < qty; i++) addItem(product)
    setJustAdded(true)
    setQty(1)
    setTimeout(() => setJustAdded(false), 900)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-ink transition-transform duration-300 hover:-translate-y-1 hover:border-gold/40">
      <div className="relative h-44 sm:h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
        {!product.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-void/70">
            <span className="rounded-full bg-void px-3 py-1 text-xs font-semibold text-cream/70">
              No disponible hoy
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg font-medium text-cream">
          {product.name}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-cream/60">
          {product.description}
        </p>

        <div className="ticket-edge h-px w-full my-1" />

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="price-tag text-lg font-semibold text-gold">
            {formatCOP(product.price)}
          </span>

          <div className="flex items-center gap-1 rounded-full border border-cream/15 bg-void/40 p-1">
            <button
              type="button"
              aria-label="Disminuir cantidad"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream"
            >
              <Minus size={14} />
            </button>
            <span className="w-5 text-center text-sm font-medium">{qty}</span>
            <button
              type="button"
              aria-label="Aumentar cantidad"
              onClick={() => setQty((q) => q + 1)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.available}
          className={`mt-2 w-full rounded-full py-2.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
            justAdded
              ? 'bg-ember text-cream'
              : 'bg-gold text-void hover:bg-gold-bright active:scale-[0.98]'
          }`}
        >
          {justAdded ? 'Agregado ✓' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  )
}
