import { Icon } from 'components/Icon';
import { Select } from 'components/Select';
import { TEXTS } from 'constants/common';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { setOrder } from 'store/slices/catalog';

import { options } from './constants';
import styles from './styles.module.pcss';

export const Sorting = () => {
  const dispatch = useAppDispatch();
  const order = useAppSelector((state) => state.catalog.order);
  const handleChange = (value: string) => dispatch(setOrder(value));
  return (
    <label className={styles.sort}>
      <Icon name="sort" />
      <Select
        id="sort"
        aria-label={TEXTS.sort}
        value={order}
        options={options}
        onChange={handleChange}
      />
    </label>
  );
};
