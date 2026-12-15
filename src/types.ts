export interface Tour {
  id: string;
  kind: 'craft' | 'tour';
  title: string;
  region: string;
  category: string;
  duration: string;
  hours: number;
  price: number;
  image: string;
  summary: string;
  details: string;
  includes: string[];
  interests: string[];
  dates: Record<string, number>;
}

export interface Booking {
  code: string;
  tour: string;
  title: string;
  day: string;
  people: number;
  total: number;
  cancelled: 0 | 1;
}

export interface State {
  tours: Tour[];
  bookings: Booking[];
}

export interface BookRequest {
  requestId: string;
  tour: string;
  day: string;
  people: number;
  name: string;
  phone: string;
}

export type Offer = Tour & { matches?: string[] };
