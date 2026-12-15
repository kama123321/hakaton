import classNames from 'classnames/bind';
import { useParams } from 'react-router-dom';

import { Back } from 'components/Back';
import { Icon } from 'components/Icon';
import { TourCover } from 'components/TourCover';
import { isSection } from 'constants/routes';
import { NotFoundPage } from 'containers/NotFoundPage';
import { useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';

import { BookingPanel } from './components/BookingPanel';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

export const TourPage = () => {
  const { id, context } = useParams();
  const { tours } = useTravelData();
  const filters = useAppSelector((state) => state.catalog.filters);
  const tour = tours.find((item) => item.id === id);
  if (!tour) return <NotFoundPage />;
  const origin =
    context && isSection(context) ? context
    : tour.kind === 'craft' ? 'crafts'
    : 'tours';
  const search = origin === 'home' ? filters : null;
  const preferred = context?.startsWith('20') ? context : search?.day;
  return (
    <>
      <Back to={origin} />
      <div className={cx('detail')}>
        <section>
          <TourCover tour={tour} detail />
          <h1>{tour.title}</h1>
          <p>{tour.details}</p>
          <h3>Что входит в стоимость</h3>
          <ul className={cx('included')}>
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
};
