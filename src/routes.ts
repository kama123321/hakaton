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

export const titles = { crafts: 'Ремесленные мастер-классы', tours: 'Туры по регионам' };
export const kinds = { crafts: 'craft', tours: 'tour' } as const;
