import type { PeriodConfig } from '../data/schedule'
import type { Appointment } from '../types/appointment'
import { AppointmentCard } from './AppointmentCard'

interface SchedulePeriodProps {
  period: PeriodConfig
  /** Já vêm filtrados pela data e ordenados por horário (Context). */
  appointments: Appointment[]
  onRemoveAppointment: (id: string) => void
}

/**
 * Seção "Manhã", "Tarde" ou "Noite" da agenda.
 * O texto do estado vazio é obrigatório pelo projeto.
 */
export function SchedulePeriod({
  period,
  appointments,
  onRemoveAppointment,
}: SchedulePeriodProps) {
  const Icon = period.icon

  return (
    <section aria-labelledby={`period-${period.id}`}>
      <header className="flex items-center gap-2">
        <Icon size={22} weight="bold" className="text-yellow" aria-hidden />

        <h2
          id={`period-${period.id}`}
          className="text-title-md font-bold text-gray-100"
        >
          {period.label}
        </h2>

        <span className="text-body-sm text-gray-300">{period.range}</span>

        <span className="ml-2 h-px flex-1 bg-gray-700" aria-hidden />
      </header>

      {appointments.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-2">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onRemove={onRemoveAppointment}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-body-sm text-gray-300">
          Você ainda não tem agendamentos cadastrados nesse período.
        </p>
      )}
    </section>
  )
}
