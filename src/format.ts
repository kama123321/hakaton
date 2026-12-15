const rubles = new Intl.NumberFormat('ru-RU')
export const price = (value: number) => rubles.format(value) + ' ₽'
export const date = (day: string) => new Date(day + 'T12:00:00Z').toLocaleDateString('ru-RU',
  {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})

const rules = new Intl.PluralRules('ru-RU')
function plural(n: number, one: string, few: string, many: string) {
  const form = rules.select(n)
  return n + ' ' + (form === 'one' ? one : form === 'few' ? few : many)
}

export const seats = (n: number) => plural(n, 'место', 'места', 'мест')
export const persons = (n: number) => plural(n, 'человек', 'человека', 'человек')
export const photo = (id: string) => '/images/' + encodeURIComponent(id) + '.webp'
export const unique = (values: string[]) => [...new Set(values)]
