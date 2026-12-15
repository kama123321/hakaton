export interface Tour {
  id: string
  kind: 'craft' | 'tour'
  title: string
  region: string
  category: string
  duration: string
  hours: number
  price: number
  image: string
  summary: string
  details: string
  includes: string[]
  interests: string[]
  dates: Record<string, number>
}

export interface Booking {
  code: string
  tour: string
  title: string
  day: string
  people: number
  total: number
  cancelled: 0 | 1
}

export interface State {
  tours: Tour[]
  bookings: Booking[]
}

export interface BookRequest {
  requestId: string
  tour: string
  day: string
  people: number
  name: string
  phone: string
}

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

async function request<T>(path: string, body?: object, signal?: AbortSignal): Promise<T> {
  const response = await fetch('/api/' + path, {
    signal,
    credentials: 'same-origin',
    ...(body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
  })
  const data = await response.json()
  if (!response.ok) throw new ApiError(data.error, response.status)
  return data
}

export const getState = (signal: AbortSignal) => request<State>('state', undefined, signal)
export const book = (input: BookRequest) => request<{ code: string }>('book', input)
export const cancel = (code: string) => request<{ ok: true }>('cancel', { code })
