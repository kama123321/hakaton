import { useState } from 'react'
import type { Booking } from '../api'
import { Icon } from '../components/Icon'
import { date, persons, price, seats } from '../format'
import { useSession } from '../useSession'
import { CancelDialog } from './CancelDialog'

export function Receipt({ booking, single }: { booking: Booking, single?: boolean }) {
  const { tours } = useSession()
  const [confirming, setConfirming] = useState(false)
  const { code, tour, day, cancelled, people, total, title } = booking
  const free = tours.find(t => t.id === tour)?.dates[day]
  return <article className="receipt panel">
    <div className="line">
      <strong className={cancelled ? 'status cancelled' : 'status'}>
        <Icon name={cancelled ? 'close' : 'check'}/>{cancelled ? 'Отменено' : 'Подтверждено'}
      </strong>
      <span>№ {code}</span>
    </div>
    <h2>{title}</h2>
    <p>{date(day)} · {persons(people)}</p>
    <div className="line">Итоговая стоимость<b>{price(total)}</b></div>
    {free != null && <a className="back" href={'#tour/' + tour + '/' + day}>
      На эту дату свободно {seats(free)} <Icon name="arrow"/>
    </a>}
    <div className="actions">
      {single ? <a className="primary" href="#trips">Мои поездки</a>
        : <a className="primary" href={'#booking/' + code}>Подробнее</a>}
      {!cancelled && free != null &&
        <button className="text" data-cancel={code} onClick={() => setConfirming(true)}>Отменить бронь</button>}
    </div>
    {confirming && <CancelDialog booking={booking} close={() => setConfirming(false)}/>}
  </article>
}
