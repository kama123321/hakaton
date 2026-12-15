import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { ContentContainer } from 'components/Layout';
import { TourCover } from 'components/TourCover';
import { Typography } from 'components/Typography';
import { TEXTS } from 'containers/TourPage/constants';
import type { Tour } from 'types/api';

import styles from './styles.module.pcss';

type TourDetailsProps = { tour: Tour };

export const TourDetails: FC<TourDetailsProps> = ({ tour }) => (
  <ContentContainer>
    <TourCover tour={tour} detail />
    <Typography variant="h1">{tour.title}</Typography>
    <Typography>{tour.details}</Typography>
    <Typography variant="h3">{TEXTS.included}</Typography>
    <ul className={styles.included}>
      {tour.includes.map((item) => (
        <li key={item}>
          <Icon name="check" />
          {item}
        </li>
      ))}
    </ul>
  </ContentContainer>
);
