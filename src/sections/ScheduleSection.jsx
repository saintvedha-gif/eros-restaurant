import { useSchedule } from '../hooks/useSchedule'

export default function ScheduleSection() {
  const { services } = useSchedule()

  return (
    <section className="border-y border-cream/10 bg-ink py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          Nuestros horarios
        </h2>
        <p className="mt-2 max-w-lg text-cream/60">
          Cada servicio se activa automáticamente según la hora del día.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {services.map((svc) => (
            <div
              key={svc.key}
              className={`rounded-2xl border p-5 transition-colors ${
                svc.isActive
                  ? 'border-ember/50 bg-ember/10'
                  : 'border-cream/10 bg-void/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{svc.emoji}</span>
                <span
                  className={`text-xs font-semibold ${
                    svc.isActive ? 'text-ember' : 'text-cream/40'
                  }`}
                >
                  {svc.isActive ? '🟢 Disponible' : '🔴 No disponible'}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl text-cream">
                {svc.label}
              </h3>
              <p className="price-tag mt-1 text-sm text-cream/60">
                {svc.startLabel} – {svc.endLabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
