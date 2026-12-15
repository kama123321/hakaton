import { Back } from 'components/Back';
import { ContentContainer } from 'components/Layout';
import { NotFoundPage } from 'containers/NotFoundPage';

import { BookingPanel } from './components/BookingPanel';
import { TourDetails } from './components/TourDetails';
import { useTourPage } from './hooks/useTourPage';
import styles from './styles.module.pcss';

export const TourPage = () => {
  const details = useTourPage();
  if (!details) return <NotFoundPage />;
  const { tour, origin, preferred, count } = details;
  return (
    <>
      <Back to={origin} />
      <ContentContainer className={styles.detail}>
        <TourDetails tour={tour} />
        <BookingPanel tour={tour} preferred={preferred} count={count} />
      </ContentContainer>
    </>
  );
};
