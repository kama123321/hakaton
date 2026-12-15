export const errorMessage = (error: unknown, fallback: string) => {
  if (error && typeof error === 'object' && 'data' in error) {
    const { data } = error;
    if (data && typeof data === 'object' && 'error' in data && typeof data.error === 'string')
      return data.error;
  }
  return fallback;
};
