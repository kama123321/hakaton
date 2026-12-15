import { useCatalog, useTravel } from '../context';
import { date, persons, unique } from '../utils/format';
import type { Filters } from '../utils/selection';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import styles from './SearchForm.module.pcss';

type PickerProps = {
  name: keyof Filters;
  icon: IconName;
  label: string;
  options: { value: string | number; label: string }[];
};

function Picker({ name, icon, label, options }: PickerProps) {
  const { draft, setDraft } = useCatalog();
  const value = draft[name];
  return (
    <label className={styles.picker}>
      <Icon name={icon} />
      <span>
        {label}
        <strong>{options.find((option) => option.value === value)?.label}</strong>
      </span>
      <Icon name="down" />
      <select
        name={name}
        aria-label={label}
        value={value}
        onChange={(event) => {
          const next = event.target.value;
          setDraft({ ...draft, [name]: name === 'people' ? Number(next) : next });
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SearchForm({ onSearch }: { onSearch: () => void }) {
  const { tours } = useTravel();
  const { draft } = useCatalog();
  const regions = unique(tours.map((t) => t.region));
  const days = unique(tours.flatMap((t) => Object.keys(t.dates))).sort();
  const capacity = Math.max(12, ...tours.flatMap((t) => Object.values(t.dates)), draft.people);
  const people = Array.from({ length: Math.min(capacity, 100) }, (_, i) => ({
    value: i + 1,
    label: persons(i + 1),
  }));
  return (
    <form
      id="search"
      className={styles.search}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <Picker
        name="region"
        icon="pin"
        label="Куда"
        options={[
          { value: '', label: 'Все регионы' },
          ...regions.map((value) => ({ value, label: value })),
        ]}
      />
      <Picker
        name="day"
        icon="calendar"
        label="Когда"
        options={[
          { value: '', label: 'Любая дата' },
          ...days.map((value) => ({ value, label: date(value) })),
        ]}
      />
      <Picker name="people" icon="users" label="Участники" options={people} />
      <Button type="submit" startIcon="search">
        Найти
      </Button>
    </form>
  );
}
