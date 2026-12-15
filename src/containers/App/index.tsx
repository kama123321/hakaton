import { Route, Routes } from 'react-router-dom';

import { PageLayout } from 'components/Layout';
import { ROUTES } from 'constants/routes';
import { BookingPage } from 'containers/BookingPage';
import { CatalogPage } from 'containers/CatalogPage';
import { MainPage } from 'containers/MainPage';
import { MatchPage } from 'containers/MatchPage';
import { NotFoundPage } from 'containers/NotFoundPage';
import { SavedPage } from 'containers/SavedPage';
import { TourPage } from 'containers/TourPage';
import { TripsPage } from 'containers/TripsPage';

export const App = () => (
  <PageLayout>
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path={ROUTES.HOME} element={<MainPage />} />
      <Route path={ROUTES.CRAFTS} element={<CatalogPage section="crafts" />} />
      <Route path={ROUTES.TOURS} element={<CatalogPage section="tours" />} />
      <Route path={ROUTES.SAVED} element={<SavedPage />} />
      <Route path={ROUTES.MATCH} element={<MatchPage />} />
      <Route path={ROUTES.TOUR} element={<TourPage />} />
      <Route path={ROUTES.TRIPS} element={<TripsPage />} />
      <Route path={ROUTES.BOOKING} element={<BookingPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </PageLayout>
);
