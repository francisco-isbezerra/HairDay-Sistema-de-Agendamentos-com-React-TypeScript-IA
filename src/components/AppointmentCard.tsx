import { Trash } from '@phosphor-icons/react'

import type { Appointment } from '../types/appointment'

interface AppointmentCardProps {
  appointment: Appointment
  /** Recebe o id e delega a exclusão para o Context. */
  onRemove: (id: string) => void
}

/**
 * Card de um agendamento: horário, nome e botão de excluir.
 */
export function AppointmentCard({
  appointment,
  onRemove,
}: AppointmentCardProps) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg border border-gray-600 bg-gray-800 px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 text-title-sm font-bold text-yellow-light">
          {appointment.time}
        </span>

        <span className="h-4 w-px shrink-0 bg-gray-600" aria-hidden />

        <span className="truncate text-body-sm text-gray-100">
          {appointment.clientName}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onRemove(appointment.id)}
        aria-label={`Excluir agendamento de ${appointment.clientName} às ${appointment.time}`}
        className="shrink-0 rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-700 hover:text-red-400 focus-visible:ring-2 focus-visible:ring-yellow focus-visible:outline-none"
      >
        <Trash size={18} aria-hidden />
      </button>
    </li>
  )
}
