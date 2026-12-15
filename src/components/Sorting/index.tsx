import classNames from 'classnames/bind';

import { Icon } from 'components/Icon';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { setOrder } from 'store/slices/catalog';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

export const Sorting = () => {
  const dispatch = useAppDispatch();
  const order = useAppSelector((state) => state.catalog.order);
  return (
    <label className={cx('sort')}>
      <Icon name="sort" />
      <select
        id="sort"
        aria-label="Сортировка"
        value={order}
        onChange={(e) => dispatch(setOrder(e.target.value))}
      >
        <option value="">По умолчанию</option>
        <option value="asc">Сначала дешевле</option>
        <option value="desc">Сначала дороже</option>
      </select>
    </label>
  );
};
