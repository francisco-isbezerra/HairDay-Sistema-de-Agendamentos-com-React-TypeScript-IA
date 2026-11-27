import {
  CloudSun,
  MoonStars,
  SunHorizon,
  type Icon,
} from '@phosphor-icons/react'

import type { Period, TimeSlot } from '../types/appointment'

export interface PeriodConfig {
  id: Period
  label: string
  range: string
  icon: Icon
  times: string[]
}

/**
 * Fonte única dos períodos e horários disponíveis.
 * Manhã: 09:00–12:00 | Tarde: 13:00–18:00 | Noite: 19:00–21:00
 */
export const PERIODS: PeriodConfig[] = [
  {
    id: 'morning',
    label: 'Manhã',
    range: '09h-12h',
    icon: SunHorizon,
    times: ['09:00', '10:00', '11:00', '12:00'],
  },
  {
    id: 'afternoon',
    label: 'Tarde',
    range: '13h-18h',
    icon: CloudSun,
    times: ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
  },
  {
    id: 'evening',
    label: 'Noite',
    range: '19h-21h',
    icon: MoonStars,
    times: ['19:00', '20:00', '21:00'],
  },
]

/**
 * Lista plana de horários, útil para validações e buscas.
 */
export const TIME_SLOTS: TimeSlot[] = PERIODS.flatMap((period) =>
  period.times.map((time) => ({ time, period: period.id })),
)

/**
 * Descobre a qual período um horário pertence.
 */
export function getPeriodByTime(time: string): Period {
  const slot = TIME_SLOTS.find((item) => item.time === time)

  if (!slot) {
    throw new Error(`Horário inválido: ${time}`)
  }

  return slot.period
}
