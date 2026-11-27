import type { PeriodConfig } from '../data/schedule'
import { TimeSlotButton } from './TimeSlotButton'

interface TimeSlotGroupProps {
  /** Objeto de src/data/schedule.ts com label, ícone e horários. */
  period: PeriodConfig
  selectedTime: string
  bookedTimes: string[]
  onSelectTime: (time: string) => void
}

/**
 * Agrupa os horários de um período (Manhã, Tarde ou Noite)
 * e usa map() para renderizar um botão para cada horário.
 */
export function TimeSlotGroup({
  period,
  selectedTime,
  bookedTimes,
  onSelectTime,
}: TimeSlotGroupProps) {
  const Icon = period.icon

  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-gray-300">
        <Icon size={16} weight="bold" className="text-yellow" aria-hidden />
        <span className="text-body-sm font-bold">{period.label}</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {period.times.map((time) => (
          <TimeSlotButton
            key={time}
            time={time}
            isSelected={selectedTime === time}
            isBooked={bookedTimes.includes(time)}
            onSelect={onSelectTime}
          />
        ))}
      </div>
    </div>
  )
}
