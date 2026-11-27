import { Schedule } from './components/Schedule'
import { Sidebar } from './components/Sidebar'

/**
 * Layout principal:
 * - Desktop: sidebar fixa de 355px + área da agenda.
 * - Mobile: sidebar (logo + formulário) empilhada acima da agenda.
 */
function App() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[355px_1fr]">
      <Sidebar />

      <main className="px-6 py-10 lg:px-14 xl:px-20">
        <Schedule />
      </main>
    </div>
  )
}

export default App
