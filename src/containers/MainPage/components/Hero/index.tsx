import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { IconButton } from 'components/IconButton';
import { ContentContainer } from 'components/Layout';
import { Typography } from 'components/Typography';
import { images, TEXTS } from 'containers/MainPage/constants';
import { photo } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type HeroProps = { frame: number; onChange: (index: number) => void };
export const Hero: FC<HeroProps> = ({ frame, onChange }) => {
  const [image, title] = images[frame];
  const handleStep = (delta: number) => onChange((frame + delta + images.length) % images.length);
  return (
    <ContentContainer className={cx('banner')}>
      <img
        className={cx('scenery', { mirrored: image === 'hero' })}
        data-image={image}
        src={photo(image)}
        alt=""
      />
      <Typography variant="h1">
        {TEXTS.hero}
        <br />
        {TEXTS.region}
      </Typography>
      <div className={cx('arrows')}>
        <span aria-live="polite">
          <Icon name="pin" />
          {title}
        </span>
        <IconButton data-step="-1" label={TEXTS.prev} icon="left" onClick={() => handleStep(-1)} />
        <IconButton data-step="1" label={TEXTS.next} icon="right" onClick={() => handleStep(1)} />
      </div>
    </ContentContainer>
  );
};
