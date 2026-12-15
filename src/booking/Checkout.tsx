import { useState } from 'react'
import { ApiError, book, type Tour } from '../api'
import { Modal } from '../components/Modal'
import { date, persons, price } from '../format'
import { useSession } from '../useSession'

interface Props {
  tour: Tour
  day: string
  people: number
  requestId: string
  close: () => void
}

export function Checkout({ tour, day, people, requestId, close }: Props) {
  const { refresh } = useSession()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    setBusy(true)
    try {
      const result = await book({ tour: tour.id, day, people, requestId,
        name: String(values.get('name')), phone: String(values.get('phone')) })
      close()
      location.hash = 'booking/' + result.code
    } catch (reason) {
      if (reason instanceof ApiError && reason.status === 409) {
        close()
        refresh(reason.message)
      } else {
        setError(reason instanceof ApiError ? reason.message : 'Нет связи. Повторите попытку.')
        setBusy(false)
      }
    }
  }

  return <Modal title="Оформление брони" close={close} busy={busy}>
    <p>{tour.title}<br/>{date(day)}, {persons(people)}</p>
    <form onSubmit={submit} onInput={() => setError('')}>
      <label>Ваше имя<input name="name" autoComplete="given-name" placeholder="Например, Алина"
        minLength={2} maxLength={80} required readOnly={busy}/></label>
      <label>Контактный телефон<input type="tel" autoComplete="tel" name="phone"
        placeholder="+7 900 000-00-00" maxLength={24} required readOnly={busy}/></label>
      <div className="line">Итого<b>{price(tour.price * people)}</b></div>
      <p className="error" role="alert">{error}</p>
      <button className="primary wide" disabled={busy}>Подтвердить бронирование</button>
      <small>Демо без оплаты и СМС. Используйте вымышленные контакты.</small>
    </form>
  </Modal>
}
