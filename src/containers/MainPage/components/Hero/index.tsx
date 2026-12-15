import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { photo } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

const images = [
  ['carpets', 'Дагестан'],
  ['sulak', 'Сулакский каньон'],
  ['valley', 'Чегемское ущелье'],
  ['hero', 'Горная Ингушетия'],
];

type HeroProps = { frame: number; change: (index: number) => void };

export const Hero: FC<HeroProps> = ({ frame, change }) => {
  const [image, title] = images[frame];
  const step = (delta: number) => change((frame + delta + images.length) % images.length);
  return (
    <section className={cx('banner')}>
      <img
        className={cx('scenery', { mirrored: image === 'hero' })}
        data-image={image}
        src={photo(image)}
        alt=""
      />
      <h1>
        Ремёсла и туры
        <br />
        Северного Кавказа
      </h1>
      <div className={cx('arrows')}>
        <span aria-live="polite">
          <Icon name="pin" />
          {title}
        </span>
        <button data-step="-1" aria-label="Предыдущий пейзаж" onClick={() => step(-1)}>
          <Icon name="left" />
        </button>
        <button data-step="1" aria-label="Следующий пейзаж" onClick={() => step(1)}>
          <Icon name="right" />
        </button>
      </div>
    </section>
  );
};
