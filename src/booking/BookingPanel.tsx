import { useState } from 'react'
import type { Tour } from '../api'
import { date, price, seats } from '../format'
import { Icon } from '../components/Icon'
import { Checkout } from './Checkout'

interface DatesProps {
  dates: Tour['dates']
  day?: string
  change: (day: string) => void
}

function DatePicker({ dates, day, change }: DatesProps) {
  return <div className="dates">
    {Object.entries(dates).map(([d, free]) =>
      <button key={d} data-day={d} aria-pressed={day === d} disabled={!free} onClick={() => change(d)}>
        {date(d)}<small>{free ? seats(free) : 'Нет мест'}</small>
      </button>
    )}
  </div>
}

interface CounterProps {
  value: string
  max: number
  change: (value: string) => void
}

function Counter({ value, max, change }: CounterProps) {
  const n = Number(value)
  const step = (delta: number) => change(String(Math.min(max, Math.max(1, Math.trunc(n) + delta))))
  return <div className="line"><b>Участники</b><div className="counter">
    <button data-add="-1" aria-label="Убрать участника" disabled={n <= 1} onClick={() => step(-1)}>−</button>
    <input id="people" type="number" min="1" max={max} value={value}
      onChange={event => change(event.target.value)} aria-label="Количество участников"/>
    <button data-add="1" aria-label="Добавить участника" disabled={n >= max} onClick={() => step(1)}>+</button>
  </div></div>
}

interface Props {
  tour: Tour
  preferred?: string
  count: number
}

export function BookingPanel({ tour, preferred, count }: Props) {
  const days = Object.keys(tour.dates)
  const initial = [preferred || '', ...days].find(d => tour.dates[d] >= count)
    ?? days.find(d => tour.dates[d] > 0)
  const [day, selectDay] = useState(initial)
  const [value, setValue] = useState(String(initial ? Math.min(count, tour.dates[initial]) : 1))
  const [open, setOpen] = useState(false)
  const [requestId] = useState(() => crypto.randomUUID())
  const max = day ? tour.dates[day] : 0
  const people = Number(value)
  const valid = Number.isInteger(people) && people > 0 && people <= max

  return <section className="panel">
    <div className="cost"><b>{price(tour.price)}</b> за человека</div>
    <h3>{tour.kind === 'craft' ? 'Дата занятия' : 'Дата поездки'}</h3>
    <DatePicker dates={tour.dates} day={day} change={selectDay}/>
    {day ? <>
      <Counter value={value} max={max} change={setValue}/>
      <div id="amount" aria-live="polite">
        {valid ? <div className="line">{price(tour.price)} × {people}<b>{price(tour.price * people)}</b></div>
          : <p className="error">Укажите целое число от 1 до {max}. Свободно {seats(max)}.</p>}
      </div>
      <button className="primary wide" id="book" disabled={!valid} onClick={() => setOpen(true)}>
        Забронировать <Icon name="arrow"/>
      </button>
      {open && <Checkout tour={tour} day={day} people={people} requestId={requestId} close={() => setOpen(false)}/>}
    </> : <p>Свободных мест нет. Выберите другой маршрут.</p>}
  </section>
}
