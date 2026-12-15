// Дата, размер группы, цена и время ограничивают выбор. Интересы определяют порядок.
export function available(tour, {region, day, people = 1}) {
  if (region && tour.region !== region) return false
  return Object.entries(tour.dates).some(([d, n]) => (!day || day === d) && n >= people)
}

export function recommend(tours, {interests, budget, hours, region}) {
  return tours.filter(t => available(t, {region}) && (!budget || t.price <= budget) &&
      (!hours || t.hours <= hours))
    .map(t => ({...t, matches: t.interests.filter(tag => interests.includes(tag))}))
    .filter(t => !interests.length || t.matches.length)
    .sort((a,b) => b.matches.length - a.matches.length || a.price - b.price)
}

// Демонстрационная подборка редакции, без счётчика продаж.
export function monthly(tours) {
  const highlights = ['pottery','chegem','stitch']
  const open = tours.filter(t => available(t,{}))
  const selected = highlights.map(id=>open.find(t=>t.id===id)).filter(Boolean)
  return [...new Set([...selected,...open])].slice(0,3)
}
