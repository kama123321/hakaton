import type { Tour } from '../api'
import { photo, price } from '../format'
import { useSession } from '../useSession'
import { Icon } from '../components/Icon'

type Offer = Tour & { matches?: string[] }

export function FavoriteButton({ tour }: { tour: Tour }) {
  const { saved, toggle } = useSession()
  const active = saved.has(tour.id)
  return <button type="button" className="heart" data-fav={tour.id} aria-pressed={active}
    aria-label={(active ? 'Удалить из избранного' : 'В избранное') + ' — ' + tour.title}
    onClick={() => toggle(tour.id)}><Icon name="heart"/></button>
}

export function TourCover({ tour, detail, rank }: { tour: Tour, detail?: boolean, rank?: number }) {
  return <>
    <div className="cover">
      <img src={photo(tour.image)} alt={tour.title}/>
      {!detail && <span className="tag">{rank && '№ ' + rank + ' · '}{tour.category}</span>}
      <FavoriteButton tour={tour}/>
    </div>
    <div className="meta"><Icon name="pin"/>{tour.region} <span/><Icon name="clock"/>{tour.duration}
      {detail && <> <span/>{tour.category}</>}
    </div>
  </>
}

export function TourCard({ tour, rank }: { tour: Offer, rank?: number }) {
  const { page } = useSession()
  return <article className="card">
    <TourCover tour={tour} rank={rank}/>
    <h3><a href={'#tour/' + tour.id + '/' + page}>{tour.title}</a></h3>
    {!!tour.matches?.length && <div className="reason"><Icon name="spark"/>{tour.matches.join(' · ')}</div>}
    <p>{tour.summary}</p>
    <div className="line"><div><b>{price(tour.price)}</b> за человека</div>
      {Object.values(tour.dates).some(Boolean) ? <Icon name="arrow"/> : 'Нет мест'}
    </div>
  </article>
}

export function TourGrid({ items, ranked }: { items: Offer[], ranked?: boolean }) {
  return <div className="grid">
    {items.map((tour, i) => <TourCard key={tour.id} tour={tour} rank={ranked ? i + 1 : undefined}/>)}
  </div>
}
