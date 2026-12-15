import type { FC } from 'react';

import { Button } from 'components/Button';
import { TEXTS as COMMON } from 'constants/common';
import { TEXTS } from 'containers/MainPage/constants';

import { Picker } from '../Picker';
import { useSearchForm, type SearchFormProps } from './useSearchForm';
import styles from './styles.module.pcss';

export const SearchForm: FC<SearchFormProps> = (props) => {
  const { draft } = props;
  const { regions, dates, people, handleChange, handleSubmit } = useSearchForm(props);
  return (
    <form id="search" className={styles.search} onSubmit={handleSubmit}>
      <Picker
        name="region"
        icon="pin"
        label={TEXTS.where}
        value={draft.region}
        options={regions}
        onChange={handleChange('region')}
      />
      <Picker
        name="day"
        icon="calendar"
        label={TEXTS.when}
        value={draft.day}
        options={dates}
        onChange={handleChange('day')}
      />
      <Picker
        name="people"
        icon="users"
        label={COMMON.participants}
        value={draft.people}
        options={people}
        onChange={handleChange('people')}
      />
      <Button type="submit" startIcon="search">
        {TEXTS.find}
      </Button>
    </form>
  );
};
