import { useAppointments } from '../context/useAppointments'
import { PERIODS } from '../data/schedule'
import { formatDateLong } from '../utils/date'
import { DateField } from './DateField'
import { SchedulePeriod } from './SchedulePeriod'

/**
 * Área principal "Sua agenda".
 * O filtro de data usa o mesmo selectedDate do Context,
 * por isso o formulário e a agenda ficam sincronizados.
 */
export function Schedule() {
  const {
    selectedDate,
    setSelectedDate,
    appointmentsByPeriod,
    removeAppointment,
  } = useAppointments()

  return (
    <div className="w-full max-w-3xl">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-lg font-bold text-gray-100">Sua agenda</h1>
          <p className="mt-1 text-body-sm text-gray-300">
            {formatDateLong(selectedDate)}
          </p>
        </div>

        <div className="sm:w-52">
          <DateField
            id="agenda-date"
            label="Filtrar agenda por data"
            value={selectedDate}
            onChange={setSelectedDate}
            hideLabel
          />
        </div>
      </header>

      <div className="mt-10 flex flex-col gap-8">
        {PERIODS.map((period) => (
          <SchedulePeriod
            key={period.id}
            period={period}
            appointments={appointmentsByPeriod[period.id]}
            onRemoveAppointment={removeAppointment}
          />
        ))}
      </div>
    </div>
  )
}
