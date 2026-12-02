/**
 * Коди мобільних операторів України (після 380).
 * Стаціонарні коди областей починаються з 3–6 (044, 0522…) — їх теж пропускаємо.
 */
const MOBILE_CODES = ['39', '50', '63', '66', '67', '68', '73', '75', '77', '91', '92', '93', '94', '95', '96', '97', '98', '99']

/**
 * Цифри номера у вигляді 380XXXXXXXXX (або початок, поки людина набирає).
 * Люди пишуть по-різному: 099…, 99…, 8099…, 38099…, +380 099…, а поле само додає 380 —
 * тож прибираємо повторний код країни (380380…) і зайвий 0 після 380.
 */
export function normalizePhoneDigits(value: string): string {
  let d = value.replace(/\D/g, '')
  if (!d) return ''
  // ще набирають код країни: «3», «38»
  if ('380'.startsWith(d)) return d
  if (d.startsWith('380')) d = d.slice(3)
  else if (d.startsWith('80')) d = d.slice(2)
  else if (d.startsWith('0')) d = d.slice(1)
  // код країни ввели вдруге або з нулем: 380 380 99…, 380 0 99…, 380 80 99…
  for (;;) {
    if (d.startsWith('380') && d.length > 3) d = d.slice(3)
    else if (d.startsWith('80') && d.length > 2) d = d.slice(2)
    else if (d.startsWith('0')) d = d.slice(1)
    else break
  }

  return `380${d}`.slice(0, 12)
}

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
