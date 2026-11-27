import { AppointmentForm } from './AppointmentForm'
import { Logo } from './Logo'

/**
 * Coluna esquerda do desktop.
 * No mobile vira o bloco superior (logo + formulário).
 */
export function Sidebar() {
  return (
    <aside className="border-b border-gray-700 px-6 py-8 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-8 lg:py-10">
      <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
        <Logo />

        <div className="mt-8">
          <AppointmentForm />
        </div>
      </div>
    </aside>
  )
}
