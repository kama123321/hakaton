import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { TourGrid } from 'components/TourGrid';
import { kinds, titles } from 'constants/catalog';
import { useTravelData } from 'hooks/useTravelData';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type PreviewProps = { section: keyof typeof titles };

export const Preview: FC<PreviewProps> = ({ section }) => {
  const { tours } = useTravelData();
  const items = tours.filter((t) => t.kind === kinds[section]).slice(0, 3);
  return (
    <>
      <div className="heading">
        <h2>{titles[section]}</h2>
        <a className={cx('more')} href={'#' + section}>
          Смотреть все <Icon name="arrow" />
        </a>
      </div>
      <TourGrid items={items} />
    </>
  );
};
