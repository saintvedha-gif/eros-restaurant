import { useEffect, useState } from 'react'
import { SCHEDULE, SCHEDULE_ORDER } from '../data/config'

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

function formatTime12h(t) {
  const [h, m] = t.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

/**
 * Dado un Date, devuelve el estado completo del restaurante:
 * - isOpen: si algún servicio está activo ahora
 * - activeService: el servicio disponible ahora mismo (o null)
 * - nextService: el próximo servicio a abrir (o null si no hay más hoy)
 * - services: estado individual de cada servicio (breakfast/lunch/fastFood)
 */
export function getRestaurantStatus(date = new Date()) {
  const day = date.getDay()
  const nowMinutes = date.getHours() * 60 + date.getMinutes()

  const services = SCHEDULE_ORDER.map((key) => {
    const svc = SCHEDULE[key]
    const runsToday = !svc.days || svc.days.includes(day)
    const startM = timeToMinutes(svc.start)
    const endM = timeToMinutes(svc.end)
    const isActive = runsToday && nowMinutes >= startM && nowMinutes < endM
    const isUpcomingToday = runsToday && nowMinutes < startM

    return {
      ...svc,
      startLabel: formatTime12h(svc.start),
      endLabel: formatTime12h(svc.end),
      isActive,
      isUpcomingToday,
      startMinutes: startM,
    }
  })

  const activeService = services.find((s) => s.isActive) || null
  const upcomingToday = services
    .filter((s) => s.isUpcomingToday)
    .sort((a, b) => a.startMinutes - b.startMinutes)[0]

  return {
    isOpen: !!activeService,
    activeService,
    nextService: upcomingToday || null,
    services,
  }
}

/**
 * Hook que mantiene el estado del restaurante actualizado cada minuto.
 */
export function useSchedule() {
  const [status, setStatus] = useState(() => getRestaurantStatus())

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getRestaurantStatus())
    }, 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return status
}
