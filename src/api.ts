import type { State, BookRequest } from './types';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch('/api/' + path, options);
  const data = await response.json();
  if (!response.ok)
    throw new ApiError(response.status, data.error || 'Не удалось выполнить запрос.');
  return data;
}

function post<T>(path: string, body: object) {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export const getState = (signal: AbortSignal) => request<State>('state', { signal });
export const book = (input: BookRequest) => post<{ code: string }>('book', input);
export const cancel = (code: string) => post<{ ok: true }>('cancel', { code });
