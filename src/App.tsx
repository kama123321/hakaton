import { Routes, Route, useLocation } from 'react-router-dom';
import { CatalogProvider } from './context';
import { Layout, NotFound } from './components/Layout';
import { Home } from './pages/Home';
import { Catalog, Saved } from './pages/Catalog';
import { Match } from './pages/Match';
import { Tour } from './pages/Tour';
import { Trips, BookingPage } from './pages/Trips';

export function App() {
  const { pathname } = useLocation();
  return (
    <CatalogProvider>
      <Layout key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/crafts" element={<Catalog section="crafts" />} />
          <Route path="/tours" element={<Catalog section="tours" />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/match" element={<Match />} />
          <Route path="/tour/:id/:context?" element={<Tour />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/booking/:code" element={<BookingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </CatalogProvider>
  );
}
