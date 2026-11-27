import { useMemo, useState, type ReactNode } from 'react'

import { getPeriodByTime } from '../data/schedule'
import type {
  Appointment,
  NewAppointment,
  Period,
} from '../types/appointment'
import { getTodayISO } from '../utils/date'
import { AppointmentsContext } from './appointments-context'

interface AppointmentsProviderProps {
  children: ReactNode
}

/**
 * Agrupa os agendamentos por período usando reduce.
 * A lista recebida já está ordenada por horário.
 */
function groupByPeriod(
  appointments: Appointment[],
): Record<Period, Appointment[]> {
  return appointments.reduce<Record<Period, Appointment[]>>(
    (groups, appointment) => {
      const period = getPeriodByTime(appointment.time)
      groups[period].push(appointment)
      return groups
    },
    {
      morning: [],
      afternoon: [],
      evening: [],
    },
  )
}

export function AppointmentsProvider({ children }: AppointmentsProviderProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [selectedDate, setSelectedDate] = useState<string>(getTodayISO)

  /**
   * filter(): mantém apenas os agendamentos da data selecionada.
   * toSorted(): ordena por horário sem mutar o array original.
   */
  const appointmentsForSelectedDate = useMemo(
    () =>
      appointments
        .filter((appointment) => appointment.date === selectedDate)
        .toSorted((a, b) => a.time.localeCompare(b.time)),
    [appointments, selectedDate],
  )

  /**
   * reduce(): transforma a lista em um objeto com três listas.
   */
  const appointmentsByPeriod = useMemo(
    () => groupByPeriod(appointmentsForSelectedDate),
    [appointmentsForSelectedDate],
  )

  /**
   * map(): cria a lista de horários já ocupados na data selecionada.
   */
  const bookedTimes = useMemo(
    () => appointmentsForSelectedDate.map((appointment) => appointment.time),
    [appointmentsForSelectedDate],
  )

  function addAppointment(data: NewAppointment) {
    const newAppointment: Appointment = {
      ...data,
      clientName: data.clientName.trim(),
      id: crypto.randomUUID(),
    }

    setAppointments((current) => [...current, newAppointment])
    setSelectedDate(data.date)
  }

  function removeAppointment(id: string) {
    setAppointments((current) =>
      current.filter((appointment) => appointment.id !== id),
    )
  }

  return (
    <AppointmentsContext
      value={{
        appointments,
        selectedDate,
        appointmentsForSelectedDate,
        appointmentsByPeriod,
        bookedTimes,
        setSelectedDate,
        addAppointment,
        removeAppointment,
      }}
    >
      {children}
    </AppointmentsContext>
  )
}
