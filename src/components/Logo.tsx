import { Scissors } from '@phosphor-icons/react'

/**
 * Logo do HairDay: tesoura em destaque + nome da marca.
 * Não recebe Props porque o visual é fixo.
 */
export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Scissors
        size={30}
        weight="bold"
        className="shrink-0 text-yellow"
        aria-hidden
      />
      <span className="text-title-lg font-bold text-gray-100">HairDay</span>
    </div>
  )
}
