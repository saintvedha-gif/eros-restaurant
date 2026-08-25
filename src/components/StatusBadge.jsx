import { useSchedule } from '../hooks/useSchedule'

export default function StatusBadge({ variant = 'default' }) {
  const { isOpen, activeService, nextService } = useSchedule()

  const containerClasses =
    variant === 'hero'
      ? 'text-base sm:text-lg px-5 py-2.5'
      : 'text-sm px-4 py-2'

  return (
    <div
      className={`inline-flex flex-col gap-0.5 rounded-full border backdrop-blur-sm ${containerClasses} ${
        isOpen
          ? 'border-ember/50 bg-ember/10 text-cream'
          : 'border-cream/20 bg-black/20 text-cream/70'
      }`}
      role="status"
    >
      <span className="flex items-center gap-2 font-semibold">
        <span className={isOpen ? 'text-ember' : 'text-wine-bright'}>
          {isOpen ? '🟢' : '🔴'}
        </span>
        {isOpen ? 'Estamos abiertos' : 'Estamos cerrados'}
        {isOpen && activeService && (
          <span className="font-normal text-cream/70">
            — {activeService.label} hasta las {activeService.endLabel}
          </span>
        )}
      </span>
      {!isOpen && nextService && (
        <span className="text-xs font-normal text-cream/60 pl-6">
          Próximo servicio: {nextService.label} desde las {nextService.startLabel}
        </span>
      )}
      {!isOpen && !nextService && (
        <span className="text-xs font-normal text-cream/60 pl-6">
          Volvemos mañana con {nextService?.label ?? 'nuestro primer servicio'}
        </span>
      )}
    </div>
  )
}
