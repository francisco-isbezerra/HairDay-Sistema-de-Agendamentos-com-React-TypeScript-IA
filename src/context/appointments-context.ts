import { createContext } from 'react'

import type {
  Appointment,
  NewAppointment,
  Period,
} from '../types/appointment'

export interface AppointmentsContextValue {
  appointments: Appointment[]
  selectedDate: string
  appointmentsForSelectedDate: Appointment[]
  appointmentsByPeriod: Record<Period, Appointment[]>
  bookedTimes: string[]
  setSelectedDate: (date: string) => void
  addAppointment: (data: NewAppointment) => void
  removeAppointment: (id: string) => void
}

/**
 * O valor inicial é null para que o hook consiga detectar
 * quando o Provider não está presente na árvore.
 */
export const AppointmentsContext = createContext<AppointmentsContextValue | null>(
  null,
)
