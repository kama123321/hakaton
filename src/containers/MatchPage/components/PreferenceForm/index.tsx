import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { useTravelData } from 'hooks/useTravelData';
import { unique } from 'utils/format';
import type { Preferences } from 'utils/selection';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type PreferenceFormProps = {
  initial: Preferences | null;
  onSubmit: (preferences: Preferences) => void;
};

export const PreferenceForm: FC<PreferenceFormProps> = ({ initial, onSubmit }) => {
  const { tours } = useTravelData();
  const choices = unique(tours.flatMap((t) => t.interests));
  const regions = unique(tours.map((t) => t.region));

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    onSubmit({
      interests: values.getAll('interest').map(String),
      budget: Number(values.get('budget')),
      hours: Number(values.get('hours')),
      region: String(values.get('region')),
    });
  }

  return (
    <form id="match" className={cx('panel', 'form')} onSubmit={submit}>
      <fieldset>
        <legend>Ваши интересы</legend>
        <div className="chips">
          {choices.map((tag) => (
            <label key={tag}>
              <input
                type="checkbox"
                name="interest"
                value={tag}
                defaultChecked={initial?.interests.includes(tag)}
              />
              <span>{tag}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={cx('criteria')}>
        <label>
          Регион
          <select name="region" defaultValue={initial?.region}>
            <option value="">Все регионы</option>
            {regions.map((region) => (
              <option key={region}>{region}</option>
            ))}
          </select>
        </label>
        <label>
          Бюджет на человека, ₽
          <input
            type="number"
            min="1"
            step="1"
            name="budget"
            defaultValue={initial?.budget || ''}
            placeholder="Без ограничений"
          />
        </label>
        <label>
          Сколько есть времени
          <select name="hours" defaultValue={initial?.hours || ''}>
            <option value="">Любая длительность</option>
            {[2, 3, 4, 6, 8, 10].map((h) => (
              <option key={h} value={h}>
                До {h} часов
              </option>
            ))}
          </select>
        </label>
        <button className="primary">
          <Icon name="spark" />
          Подобрать
        </button>
      </div>
    </form>
  );
};
