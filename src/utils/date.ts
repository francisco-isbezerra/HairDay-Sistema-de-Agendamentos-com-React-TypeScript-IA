const LOCALE = 'pt-BR'

/**
 * Converte um Date local para o formato YYYY-MM-DD.
 * Evita o problema de fuso horário do toISOString().
 */
export function toISODate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/**
 * Retorna a data de hoje no formato aceito pelo <input type="date">.
 */
export function getTodayISO(): string {
  return toISODate(new Date())
}

/**
 * Converte YYYY-MM-DD em um Date local validado.
 * Retorna null quando a string estiver vazia ou inválida.
 */
function parseValidISODate(date: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return null
  }

  const [year, month, day] = date.split('-').map(Number)
  const parsed = new Date(year, month - 1, day)

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null
  }

  return parsed
}

/**
 * Converte YYYY-MM-DD em um Date local.
 */
export function parseISODate(date: string): Date {
  return parseValidISODate(date) ?? new Date(NaN)
}

/**
 * Exibe a data no formato brasileiro: 27/11/2026.
 */
export function formatDateToBR(date: string): string {
  const parsed = parseValidISODate(date)
  if (!parsed) return ''

  return new Intl.DateTimeFormat(LOCALE).format(parsed)
}

/**
 * Exibe a data por extenso: Sexta-feira, 27 de novembro.
 */
export function formatDateLong(date: string): string {
  const parsed = parseValidISODate(date)
  if (!parsed) return ''

  const formatted = new Intl.DateTimeFormat(LOCALE, {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  }).format(parsed)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}
