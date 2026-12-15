import type { FC, PropsWithChildren } from 'react';
import { useLocation } from 'react-router-dom';

import { Footer } from 'components/Footer';
import { Header } from 'components/Header';
import { Toast } from 'components/Toast';

import { PageContent } from './components/PageContent';

export const PageLayout: FC<PropsWithChildren> = ({ children }) => {
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <PageContent key={pathname}>{children}</PageContent>
      <Footer />
      <Toast />
    </>
  );
};

export { ContentContainer } from './components/ContentContainer';
export { ContentHeader } from './components/ContentHeader';
export { SummaryRow } from './components/SummaryRow';
export { FooterActions } from './components/FooterActions';
