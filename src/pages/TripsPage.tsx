import { Receipt } from '../booking/Receipt'
import { Back, Empty } from '../components/Layout'
import { useSession } from '../useSession'

export function TripsPage({ code }: { code?: string }) {
  const { bookings } = useSession()
  if (code !== undefined) {
    const booking = bookings.find(b => b.code === code)
    if (!booking) return <Empty title="Страница не найдена"/>
    return <>
      <Back/>
      <div className="single">
        <h1>{booking.cancelled ? 'Бронь отменена' : 'Бронь подтверждена'}</h1>
        <Receipt booking={booking} single/>
      </div>
    </>
  }

  return <>
    <Back/><h1>Мои поездки</h1>
    {bookings.length ? <section className="history">
      {bookings.map(b => <Receipt key={b.code} booking={b}/>)}
    </section> : <Empty title="У вас пока нет поездок"/>}
  </>
}
