import { CalendarBlank, CaretDown } from '@phosphor-icons/react'

interface DateFieldProps {
  /** Liga o <label> ao <input> (acessibilidade). */
  id: string
  label: string
  /** Data no formato YYYY-MM-DD, usado pelo input type="date". */
  value: string
  onChange: (date: string) => void
  /** Esconde o label visualmente, mantendo-o para leitores de tela. */
  hideLabel?: boolean
}

/**
 * Campo de data reutilizado no formulário e no filtro da agenda.
 * O input nativo type="date" cuida do calendário do navegador.
 */
export function DateField({
  id,
  label,
  value,
  onChange,
  hideLabel = false,
}: DateFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className={
          hideLabel
            ? 'sr-only'
            : 'mb-2 block text-body-sm font-bold text-gray-200'
        }
      >
        {label}
      </label>

      <div className="relative">
        <CalendarBlank
          size={20}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-yellow"
          aria-hidden
        />
        <input
          id={id}
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full rounded-lg border border-gray-600 bg-gray-800 pr-10 pl-11 text-body-md text-gray-100 outline-none transition-colors focus:border-yellow focus:ring-1 focus:ring-yellow"
        />
        <CaretDown
          size={16}
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-300"
          aria-hidden
        />
      </div>
    </div>
  )
}
