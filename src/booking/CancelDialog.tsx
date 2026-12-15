import { useState } from 'react'
import { ApiError, cancel, type Booking } from '../api'
import { Modal } from '../components/Modal'
import { date, seats } from '../format'
import { useSession } from '../useSession'

export function CancelDialog({ booking, close }: { booking: Booking, close: () => void }) {
  const { refresh } = useSession()
  const [busy, setBusy] = useState(false)

  async function confirm() {
    setBusy(true)
    try {
      await cancel(booking.code)
      refresh('Бронь отменена. Места снова доступны.')
    } catch (reason) {
      refresh(reason instanceof ApiError ? reason.message : 'Ошибка связи. Проверьте статус брони.')
    }
    close()
  }

  return <Modal title="Отменить бронь?" close={close} busy={busy}>
    <p>{booking.title}, {date(booking.day)}. После отмены освободится {seats(booking.people)}.</p>
    <button className="primary wide" id="confirm" disabled={busy} onClick={confirm}>Да, отменить бронь</button>
    <button className="text wide" id="keep" disabled={busy} onClick={close}>Оставить бронь</button>
  </Modal>
}
