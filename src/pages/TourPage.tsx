import type { Tour } from '../api'
import { TourCover } from '../catalog/TourCard'
import type { Filters } from '../catalog/selection'
import { Back, sections, type Section } from '../components/Layout'
import { Icon } from '../components/Icon'
import { BookingPanel } from '../booking/BookingPanel'

interface Props {
  tour: Tour
  context?: string
  filters: Filters | null
}

export function TourPage({ tour, context, filters }: Props) {
  const origin = context && Object.hasOwn(sections, context) ? context as Section
    : tour.kind === 'craft' ? 'crafts' : 'tours'
  const search = origin === 'home' ? filters : null
  const preferred = context?.startsWith('20') ? context : search?.day
  return <>
    <Back to={origin}/>
    <div className="detail">
      <section>
        <TourCover tour={tour} detail/>
        <h1>{tour.title}</h1><p>{tour.details}</p>
        <h3>Что входит в стоимость</h3>
        <ul className="included">
          {tour.includes.map(item => <li key={item}><Icon name="check"/>{item}</li>)}
        </ul>
      </section>
      <BookingPanel tour={tour} preferred={preferred} count={search?.people ?? 1}/>
    </div>
  </>
}
