import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { TourGrid } from 'components/TourGrid';
import { useTravelData } from 'hooks/useTravelData';
import { monthly } from 'utils/selection';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type FeaturedProps = { personalize: () => void };

export const Featured: FC<FeaturedProps> = ({ personalize }) => {
  const { tours } = useTravelData();
  const top = monthly(tours);
  if (!top.length) return null;
  return (
    <section className={cx('featured')}>
      <div>
        <h1>{top.length === 3 ? 'Топ-3 месяца' : 'Выбор месяца'}</h1>
        <p>Идеи для путешествия по Северному Кавказу</p>
      </div>
      <button className="primary" data-personal="" onClick={personalize}>
        <Icon name="spark" />
        Подобрать для себя
      </button>
      <TourGrid items={top} ranked />
    </section>
  );
};
