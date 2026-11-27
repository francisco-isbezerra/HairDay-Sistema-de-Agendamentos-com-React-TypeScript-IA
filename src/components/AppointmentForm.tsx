import { useState, type FormEvent } from 'react'
import { UserSquare } from '@phosphor-icons/react'

import { useAppointments } from '../context/useAppointments'
import { PERIODS } from '../data/schedule'
import { DateField } from './DateField'
import { TimeSlotGroup } from './TimeSlotGroup'

/**
 * Formulário de novo agendamento.
 * Lê e altera o AppointmentsContext através do hook useAppointments().
 */
export function AppointmentForm() {
  const {
    selectedDate,
    setSelectedDate,
    bookedTimes,
    addAppointment,
  } = useAppointments()

  const [clientName, setClientName] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  /**
   * A data pode mudar pelo formulário ou pelo filtro da agenda.
   * Quando isso acontece, ajustamos o estado durante a renderização
   * (padrão recomendado pelo React) para limpar o horário escolhido,
   * pois ele pode estar ocupado no novo dia.
   */
  const [dateOfSelection, setDateOfSelection] = useState(selectedDate)

  if (dateOfSelection !== selectedDate) {
    setDateOfSelection(selectedDate)
    setSelectedTime('')
    setErrorMessage('')
  }

  function handleSelectTime(time: string) {
    // Clicar no mesmo horário novamente desmarca.
    setSelectedTime((current) => (current === time ? '' : time))
    setErrorMessage('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!selectedDate || !selectedTime || !clientName.trim()) {
      setErrorMessage('Preencha data, horário e nome do cliente para agendar.')
      return
    }

    // Proteção extra: o botão já fica disabled, mas validamos antes de salvar.
    if (bookedTimes.includes(selectedTime)) {
      setErrorMessage('Esse horário já está ocupado. Escolha outro.')
      return
    }

    addAppointment({
      clientName,
      date: selectedDate,
      time: selectedTime,
    })

    setClientName('')
    setSelectedTime('')
    setErrorMessage('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <h2 className="text-title-md font-bold text-gray-100">
        Faça seu agendamento
      </h2>

      <DateField
        id="appointment-date"
        label="Data"
        value={selectedDate}
        onChange={setSelectedDate}
      />

      <fieldset>
        <legend className="mb-3 text-body-sm font-bold text-gray-200">
          Horário
        </legend>

        <div className="flex flex-col gap-3">
          {PERIODS.map((period) => (
            <TimeSlotGroup
              key={period.id}
              period={period}
              selectedTime={selectedTime}
              bookedTimes={bookedTimes}
              onSelectTime={handleSelectTime}
            />
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="client-name"
          className="mb-2 block text-body-sm font-bold text-gray-200"
        >
          Nome do cliente
        </label>
        <div className="relative">
          <UserSquare
            size={20}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-yellow"
            aria-hidden
          />
          <input
            id="client-name"
            type="text"
            value={clientName}
            onChange={(event) => {
              setClientName(event.target.value)
              setErrorMessage('')
            }}
            placeholder="Ex.: Ana Souza"
            autoComplete="off"
            className="h-12 w-full rounded-lg border border-gray-600 bg-gray-800 pr-3 pl-11 text-body-md text-gray-100 outline-none transition-colors placeholder:text-gray-400 focus:border-yellow focus:ring-1 focus:ring-yellow"
          />
        </div>
      </div>

      {errorMessage && (
        <p role="alert" className="text-body-sm text-red-400">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        className="h-12 rounded-lg bg-yellow text-body-sm font-bold text-gray-900 transition-colors hover:bg-yellow-light focus-visible:ring-2 focus-visible:ring-yellow-light focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 focus-visible:outline-none"
      >
        Agendar
      </button>
    </form>
  )
}
