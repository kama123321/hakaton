import type { FC } from 'react';

import { Button } from 'components/Button';
import { ContentHeader } from 'components/Layout';
import { TourGrid } from 'components/TourGrid';
import { kinds, titles } from 'constants/catalog';
import { TEXTS } from 'containers/MainPage/constants';
import { useTravelData } from 'hooks/useTravelData';

import styles from './styles.module.pcss';

type PreviewProps = { section: keyof typeof titles };

export const Preview: FC<PreviewProps> = ({ section }) => {
  const { tours } = useTravelData();
  const items = tours.filter((tour) => tour.kind === kinds[section]).slice(0, 3);
  return (
    <>
      <ContentHeader level="h2" title={titles[section]}>
        <Button variant="plain" className={styles.more} href={'#' + section} endIcon="arrow">
          {TEXTS.more}
        </Button>
      </ContentHeader>
      <TourGrid items={items} />
    </>
  );
};
