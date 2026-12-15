export const readSaved = (): string[] => {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem('saved') ?? '[]');
    if (Array.isArray(ids)) return ids.filter((id) => typeof id === 'string');
  } catch {
    /* Хранилище браузера может быть отключено. */
  }
  return [];
};
