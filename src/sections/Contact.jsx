import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { RESTAURANT_CONFIG, SCHEDULE, SCHEDULE_ORDER } from '../data/config'
import { buildWhatsAppUrl } from '../lib/format'

export default function Contact() {
  const whatsappUrl = buildWhatsAppUrl({
    phoneNumber: RESTAURANT_CONFIG.whatsappNumber,
    message: `Hola, ${RESTAURANT_CONFIG.name} 👋 Quisiera hacer una consulta.`,
  })

  return (
    <section id="contacto" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          Contáctanos
        </h2>
        <p className="mt-2 max-w-lg text-cream/60">
          Escríbenos, llámanos o visítanos. Estamos para atenderte.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 flex-shrink-0 text-gold" size={20} />
              <div>
                <p className="text-sm font-medium text-cream">Dirección</p>
                <p className="text-sm text-cream/60">
                  {RESTAURANT_CONFIG.address}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-1 flex-shrink-0 text-gold" size={20} />
              <div>
                <p className="text-sm font-medium text-cream">Teléfono</p>
                <p className="text-sm text-cream/60">
                  {RESTAURANT_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-2 border-t border-dashed border-cream/10 pt-5">
              {SCHEDULE_ORDER.map((key) => {
                const svc = SCHEDULE[key]
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-cream/70">
                      {svc.emoji} {svc.label}
                    </span>
                    <span className="price-tag text-cream/50">
                      {svc.start} – {svc.end}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-cream transition active:scale-[0.98]"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={`tel:${RESTAURANT_CONFIG.phone}`}
                className="flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                <Phone size={16} />
                Llamar
              </a>
              <a
                href={RESTAURANT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                <MapPin size={16} />
                Cómo llegar
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-cream/10 bg-ink">
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-2 p-8 text-center">
              <MapPin className="text-cream/20" size={36} />
              <p className="text-sm text-cream/40">
                Mapa pendiente — reemplazar con la ubicación real
                <br />
                (
                <span className="price-tag text-cream/50">
                  {RESTAURANT_CONFIG.googleMapsUrl}
                </span>
                )
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
