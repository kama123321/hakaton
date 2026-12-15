import type { FC } from 'react';

import { TourGrid } from 'components/TourGrid';
import { useTravelData } from 'hooks/useTravelData';
import { recommend, type Preferences } from 'utils/selection';

type SuggestionsProps = { preferences: Preferences; clear: () => void };

export const Suggestions: FC<SuggestionsProps> = ({ preferences, clear }) => {
  const { tours } = useTravelData();
  const items = recommend(tours, preferences);
  if (!items.length)
    return (
      <div className="empty">
        <h3>Совпадений нет</h3>
        <p>Попробуйте выбрать другой интерес или увеличить бюджет.</p>
        <button className="text" data-clear="" onClick={clear}>
          Очистить подборку
        </button>
      </div>
    );
  return (
    <>
      <div className="heading">
        <h2>
          Подходящие варианты <small>{items.length}</small>
        </h2>
        <button className="text" data-clear="" onClick={clear}>
          Сбросить
        </button>
      </div>
      <TourGrid items={items} />
    </>
  );
};
