/**
 * Períodos do dia usados no formulário e na agenda.
 */
export type Period = 'morning' | 'afternoon' | 'evening'

/**
 * Agendamento salvo no estado global.
 * - date: formato ISO curto (YYYY-MM-DD)
 * - time: formato HH:mm
 */
export interface Appointment {
  id: string
  clientName: string
  date: string
  time: string
}

/**
 * Dados necessários para criar um agendamento.
 * O id é gerado pelo AppointmentsContext.
 */
export type NewAppointment = Omit<Appointment, 'id'>

/**
 * Horário disponível e o período ao qual pertence.
 */
export interface TimeSlot {
  time: string
  period: Period
}
