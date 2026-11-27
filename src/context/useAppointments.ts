import { useContext } from 'react'

import {
  AppointmentsContext,
  type AppointmentsContextValue,
} from './appointments-context'

/**
 * Hook customizado para consumir o contexto com segurança.
 * O `| null` do createContext é removido pelo runtime check.
 */
export function useAppointments(): AppointmentsContextValue {
  const context = useContext(AppointmentsContext)

  if (!context) {
    throw new Error(
      'useAppointments deve ser usado dentro de AppointmentsProvider',
    )
  }

  return context
}
