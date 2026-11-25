/**
 * Коди мобільних операторів України (після 380).
 * Стаціонарні коди областей починаються з 3–6 (044, 0522…) — їх теж пропускаємо.
 */
const MOBILE_CODES = ['39', '50', '63', '66', '67', '68', '73', '75', '77', '91', '92', '93', '94', '95', '96', '97', '98', '99']

/**
 * Помилка для номера або null, якщо номер виглядає справжнім.
 * Poster відхиляє неіснуючі коди (напр. 070) — замовлення тоді не доходить на касу.
 */
export function phoneError(value: string): string | null {
  const d = value.replace(/\D/g, '')
  if (d.length !== 12 || !d.startsWith('380')) return 'Вкажіть номер у форматі +380 XX XXX XX XX'
  const code = d.slice(3, 5)
  const landline = /^[3-6]/.test(code)
  if (!MOBILE_CODES.includes(code) && !landline) return `Код оператора 0${code} не існує — перевірте номер`
  if (/^(\d)\1+$/.test(d.slice(5))) return 'Перевірте номер телефону'
  return null
}
