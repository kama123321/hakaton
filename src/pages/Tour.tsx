import { useParams } from 'react-router-dom';
import { Back, NotFound } from '../components/Layout';
import { Icon } from '../components/Icon';
import { TourCover } from '../components/TourCard';
import { BookingPanel } from '../components/BookingPanel';
import { useTravel, useCatalog } from '../context';
import { isSection } from '../routes';
import styles from './Tour.module.pcss';

export function Tour() {
  const { id, context } = useParams();
  const { tours } = useTravel();
  const { filters } = useCatalog();
  const tour = tours.find((t) => t.id === id);
  if (!tour) return <NotFound />;
  const origin =
    context && isSection(context) ? context
    : tour.kind === 'craft' ? 'crafts'
    : 'tours';
  const search = origin === 'home' ? filters : null;
  const preferred = context && Object.hasOwn(tour.dates, context) ? context : search?.day;

  return (
    <>
      <Back to={origin} />
      <div className={styles.detail}>
        <section>
          <TourCover tour={tour} detail />
          <h1>{tour.title}</h1>
          <p>{tour.details}</p>
          <h3>Что входит в стоимость</h3>
          <ul className={styles.included}>
            {tour.includes.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <BookingPanel tour={tour} preferred={preferred} count={search?.people ?? 1} />
      </div>
    </>
  );
}
