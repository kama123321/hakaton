import { useLocation } from 'react-router-dom';
import { useCatalog } from '../context';
import { tourUrl } from '../routes';
import type { Offer } from '../types';
import { price, photo } from '../utils/format';
import { Icon } from './Icon';
import styles from './TourCard.module.pcss';

type CardProps = { tour: Offer; rank?: number };

export function TourCover({ tour, detail, rank }: CardProps & { detail?: boolean }) {
  const { saved, toggleFavorite } = useCatalog();
  const active = saved.includes(tour.id);
  return (
    <>
      <div className={styles.cover}>
        <img src={photo(tour.image)} alt={tour.title} />
        {!detail && (
          <span className={styles.tag}>
            {rank && '№ ' + rank + ' · '}
            {tour.category}
          </span>
        )}
        <button
          type="button"
          className={styles.heart}
          data-fav={tour.id}
          aria-pressed={active}
          aria-label={(active ? 'Удалить из избранного' : 'В избранное') + ' — ' + tour.title}
          onClick={() => toggleFavorite(tour.id)}
        >
          <Icon name="heart" />
        </button>
      </div>
      <div className={styles.meta}>
        <Icon name="pin" />
        {tour.region} <span />
        <Icon name="clock" />
        {tour.duration}
        {detail && (
          <>
            {' '}
            <span />
            {tour.category}
          </>
        )}
      </div>
    </>
  );
}

function TourCard({ tour, rank }: CardProps) {
  const page = useLocation().pathname.split('/')[1] || 'home';
  return (
    <article className={styles.card}>
      <TourCover tour={tour} rank={rank} />
      <h3>
        <a href={tourUrl(tour.id, page)}>{tour.title}</a>
      </h3>
      {!!tour.matches?.length && (
        <div className={styles.reason}>
          <Icon name="spark" />
          {tour.matches.join(' · ')}
        </div>
      )}
      <p>{tour.summary}</p>
      <div className="line">
        <div>
          <b>{price(tour.price)}</b> за человека
        </div>
        {Object.values(tour.dates).some(Boolean) ?
          <Icon name="arrow" />
        : 'Нет мест'}
      </div>
    </article>
  );
}

export function TourGrid({ items, ranked }: { items: Offer[]; ranked?: boolean }) {
  return (
    <div className={styles.grid}>
      {items.map((tour, i) => (
        <TourCard key={tour.id} tour={tour} rank={ranked ? i + 1 : undefined} />
      ))}
    </div>
  );
}
