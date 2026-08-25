import { RESTAURANT_CONFIG, SCHEDULE, SCHEDULE_ORDER } from '../data/config'
import Emblem from './Emblem'

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#nosotros', label: 'Sobre nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Emblem className="h-9 w-9 flex-shrink-0" showDot={false} />
            <p className="font-display text-xl text-cream">
              {RESTAURANT_CONFIG.name}
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-cream/50">
            {RESTAURANT_CONFIG.tagline}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Navegación
          </p>
          <ul className="mt-3 flex flex-col gap-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-cream/60 transition hover:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Horarios
          </p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {SCHEDULE_ORDER.map((key) => {
              const svc = SCHEDULE[key]
              return (
                <li
                  key={key}
                  className="flex justify-between text-sm text-cream/60"
                >
                  <span>{svc.label}</span>
                  <span className="price-tag">
                    {svc.start}–{svc.end}
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-sm text-cream/60">
            {RESTAURANT_CONFIG.address}
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10 px-5 py-5 text-center text-xs text-cream/40">
        © 2026 {RESTAURANT_CONFIG.name}. Todos los derechos reservados.
      </div>
    </footer>
  )
}
