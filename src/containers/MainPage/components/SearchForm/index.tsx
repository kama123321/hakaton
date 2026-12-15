import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { useTravelData } from 'hooks/useTravelData';
import { date, persons, unique } from 'utils/format';
import type { Filters } from 'utils/selection';

import { Picker } from '../Picker';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type SearchFormProps = {
  draft: Filters;
  change: (value: Filters) => void;
  search: () => void;
};

export const SearchForm: FC<SearchFormProps> = ({ draft, change, search }) => {
  const { tours } = useTravelData();
  const days = unique(tours.flatMap((t) => Object.keys(t.dates))).sort();
  const regions = unique(tours.map((t) => t.region));
  const capacity = Math.max(12, ...tours.flatMap((t) => Object.values(t.dates)), draft.people);
  return (
    <form
      className={cx('search')}
      id="search"
      onSubmit={(event) => {
        event.preventDefault();
        search();
      }}
    >
      <Picker
        name="region"
        icon="pin"
        label="Куда"
        value={draft.region}
        options={[['', 'Все регионы'], ...regions.map((r): [string, string] => [r, r])]}
        onChange={(region) => change({ ...draft, region })}
      />
      <Picker
        name="day"
        icon="calendar"
        label="Когда"
        value={draft.day}
        options={[['', 'Любая дата'], ...days.map((d): [string, string] => [d, date(d)])]}
        onChange={(day) => change({ ...draft, day })}
      />
      <Picker
        name="people"
        icon="users"
        label="Участники"
        value={draft.people}
        options={Array.from({ length: Math.min(capacity, 100) }, (_, n) => [n + 1, persons(n + 1)])}
        onChange={(v) => change({ ...draft, people: Number(v) })}
      />
      <button className="primary">
        <Icon name="search" />
        Найти
      </button>
    </form>
  );
};
