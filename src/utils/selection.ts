import type { Tour } from 'types/api';

export interface Filters {
  region: string;
  day: string;
  people: number;
}
export const defaults: Filters = { region: '', day: '', people: 1 };

export interface Preferences {
  interests: string[];
  budget?: number;
  hours?: number;
  region?: string;
}

export function available(tour: Tour, { region, day, people = 1 }: Partial<Filters>) {
  if (region && tour.region !== region) return false;
  return Object.entries(tour.dates).some(([d, n]) => (!day || day === d) && n >= people);
}

export function recommend(tours: Tour[], { interests, budget, hours, region }: Preferences) {
  return tours
    .filter(
      (t) =>
        available(t, { region }) && (!budget || t.price <= budget) && (!hours || t.hours <= hours),
    )
    .map((t) => ({ ...t, matches: t.interests.filter((tag) => interests.includes(tag)) }))
    .filter((t) => !interests.length || t.matches.length)
    .sort((a, b) => b.matches.length - a.matches.length || a.price - b.price);
}

export function monthly(tours: Tour[]) {
  const highlights = ['pottery', 'chegem', 'stitch'];
  const open = tours.filter((t) => available(t, {}));
  const selected = highlights
    .map((id) => open.find((t) => t.id === id))
    .filter((t) => t !== undefined);
  return [...new Set([...selected, ...open])].slice(0, 3);
}
