const rubles = new Intl.NumberFormat('ru-RU');
export const price = (value: number) => rubles.format(value) + ' ₽';
const dayFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
export const date = (day: string) =>
  dayFormat.format(new Date(day + 'T12:00:00Z')).replace(/\sг\.$/u, '\u00a0г.');

const rules = new Intl.PluralRules('ru-RU');
function plural(n: number, one: string, few: string, many: string) {
  const form = rules.select(n);
  return (
    n +
    ' ' +
    (form === 'one' ? one
    : form === 'few' ? few
    : many)
  );
}

export const seats = (n: number) => plural(n, 'место', 'места', 'мест');
export const persons = (n: number) => plural(n, 'человек', 'человека', 'человек');
export const photo = (id: string) => '/images/' + encodeURIComponent(id) + '.webp';
export const unique = (values: string[]) => [...new Set(values)];
