interface TimeSlotButtonProps {
  time: string
  isSelected: boolean
  /** Horário já ocupado na data escolhida. */
  isBooked: boolean
  onSelect: (time: string) => void
}

/**
 * Um horário clicável. O estado visual é decidido por três flags:
 * - isBooked: fica desabilitado (não dispara clique);
 * - isSelected: ganha a borda amarela do Figma;
 * - padrão: cinza com hover.
 */
export function TimeSlotButton({
  time,
  isSelected,
  isBooked,
  onSelect,
}: TimeSlotButtonProps) {
  const stateClasses = isBooked
    ? 'border-gray-700 bg-gray-800/40 text-gray-500 line-through'
    : isSelected
      ? 'border-yellow bg-gray-800 text-yellow-light'
      : 'border-gray-600 bg-gray-800 text-gray-200 hover:border-gray-500 hover:text-gray-100'

  return (
    <button
      type="button"
      onClick={() => onSelect(time)}
      disabled={isBooked}
      aria-pressed={isSelected}
      aria-label={
        isBooked
          ? `${time} — horário já agendado`
          : `Selecionar horário ${time}`
      }
      className={`h-10 rounded-lg border text-body-sm transition-colors focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 focus-visible:outline-none ${stateClasses}`}
    >
      {time}
    </button>
  )
}
