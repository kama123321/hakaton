export const ROUTES = {
  HOME: '/home',
  CRAFTS: '/crafts',
  TOURS: '/tours',
  MATCH: '/match',
  SAVED: '/saved',
  TRIPS: '/trips',
  TOUR: '/tour/:id/:context?',
  BOOKING: '/booking/:code',
} as const;

export const sections = {
  home: 'Главная',
  crafts: 'Каталог',
  tours: 'Туры',
  match: 'Подборка',
  saved: 'Избранное',
  trips: 'Мои поездки',
};
export type Section = keyof typeof sections;
export const isSection = (value: string): value is Section => Object.hasOwn(sections, value);
export const tourUrl = (id: string, context: string) =>
  '#tour/' + encodeURIComponent(id) + '/' + encodeURIComponent(context);
export const bookingUrl = (code: string) => '#booking/' + encodeURIComponent(code);
