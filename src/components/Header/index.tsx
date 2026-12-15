import classNames from 'classnames/bind';

import { Icon } from 'components/Icon';
import { TEXTS } from 'constants/common';
import { sections, type Section } from 'constants/routes';
import { useSection } from 'hooks/useSection';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

export const Header = () => {
  const page = useSection();
  return (
    <header className={cx('header')}>
      <div className={cx('wrap', 'inner')}>
        <a className={cx('brand')} href="#home">
          <img src="/mark.svg" width="70" height="70" alt="" />
          {TEXTS.brand}
        </a>
        <nav aria-label={TEXTS.menu} className={cx('menu')}>
          {(Object.keys(sections) as Section[]).map((key) => {
            const icon =
              key === 'saved' ? 'heart'
              : key === 'trips' ? 'ticket'
              : null;
            return (
              <a
                key={key}
                href={'#' + key}
                className={cx({ action: icon })}
                aria-label={sections[key]}
                title={sections[key]}
                aria-current={page === key ? 'page' : undefined}
              >
                {icon ?
                  <Icon name={icon} />
                : sections[key]}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
