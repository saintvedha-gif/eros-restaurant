import { RESTAURANT_CONFIG } from '../data/config'

export default function About() {
  return (
    <section id="nosotros" className="border-y border-cream/10 bg-ink py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-gold/20">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
              alt="Interior de Eros Restaurant"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
          <div className="ticket-edge absolute -bottom-4 left-6 h-px w-2/3" />
        </div>

        <div>
          <span className="price-tag text-xs uppercase tracking-widest text-gold">
            Nuestra historia
          </span>
          <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
            Sobre {RESTAURANT_CONFIG.name}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/70">
            {RESTAURANT_CONFIG.description}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { label: 'Fresco', value: 'Cada día' },
              { label: 'Preparación', value: 'Artesanal' },
              { label: 'Servicio', value: 'Cercano' },
            ].map((v) => (
              <div
                key={v.label}
                className="rounded-xl border border-cream/10 bg-void/40 p-4 text-center"
              >
                <p className="font-display text-lg text-gold">{v.value}</p>
                <p className="mt-1 text-xs text-cream/50">{v.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
