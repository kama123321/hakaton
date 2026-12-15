import type { FC } from 'react';

import { Button } from 'components/Button';
import { Card } from 'components/Card';
import { Chip } from 'components/Chip';
import { ChipGroup } from 'components/ChipGroup';
import { Select } from 'components/Select';
import { TextField } from 'components/TextField';
import { durations, TEXTS } from 'containers/MatchPage/constants';
import type { Preferences } from 'utils/selection';

import { usePreferenceForm } from './usePreferenceForm';
import styles from './styles.module.pcss';

type PreferenceFormProps = {
  initial: Preferences | null;
  onSubmit: (preferences: Preferences) => void;
};

export const PreferenceForm: FC<PreferenceFormProps> = ({ initial, onSubmit }) => {
  const { choices, regions, handleSubmit } = usePreferenceForm(onSubmit);
  return (
    <Card as="form" id="match" className={styles.form} onSubmit={handleSubmit}>
      <ChipGroup label={TEXTS.interests} showLegend>
        {choices.map((tag) => (
          <Chip
            key={tag}
            name="interest"
            value={tag}
            label={tag}
            defaultChecked={initial?.interests.includes(tag)}
          />
        ))}
      </ChipGroup>
      <div className={styles.criteria}>
        <Select
          label={TEXTS.region}
          name="region"
          defaultValue={initial?.region}
          options={regions}
        />
        <TextField
          label={TEXTS.budget}
          type="number"
          min="1"
          step="1"
          name="budget"
          defaultValue={initial?.budget || ''}
          placeholder={TEXTS.unlimited}
        />
        <Select
          label={TEXTS.time}
          name="hours"
          defaultValue={initial?.hours || ''}
          options={durations}
        />
        <Button type="submit" startIcon="spark">
          {TEXTS.submit}
        </Button>
      </div>
    </Card>
  );
};
