import { useRef, type FormEvent } from 'react';
import { Button } from '../components/Button';
import { TourGrid } from '../components/TourCard';
import { useTravel, useCatalog } from '../context';
import { unique } from '../utils/format';
import { monthly, recommend } from '../utils/selection';
import styles from './Match.module.pcss';

export function Match() {
  const { tours } = useTravel();
  const { preferences, setPreferences } = useCatalog();
  const personal = useRef<HTMLElement>(null);
  const results = useRef<HTMLElement>(null);
  const top = monthly(tours);
  const suggestions = preferences ? recommend(tours, preferences) : null;
  const choices = unique(tours.flatMap((t) => t.interests));
  const regions = unique(tours.map((t) => t.region));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setPreferences({
      interests: values.getAll('interest').map(String),
      budget: Number(values.get('budget')),
      hours: Number(values.get('hours')),
      region: String(values.get('region')),
    });
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
  }
  function clear() {
    setPreferences(null);
    personal.current?.scrollIntoView();
  }
  function start() {
    personal.current?.scrollIntoView({ behavior: 'smooth' });
    personal.current?.querySelector('input')?.focus({ preventScroll: true });
  }

  return (
    <>
      {top.length > 0 && (
        <section className={styles.featured}>
          <div>
            <h1>{top.length === 3 ? 'Топ-3 месяца' : 'Выбор месяца'}</h1>
            <p>Идеи для путешествия по Северному Кавказу</p>
          </div>
          <Button startIcon="spark" data-personal="" onClick={start}>
            Подобрать для себя
          </Button>
          <TourGrid items={top} ranked />
        </section>
      )}
      <section className={styles.match} id="personal" ref={personal}>
        <h2>Персональная подборка</h2>
        <p>
          Выберите, что вам интересно. Сначала покажем мастер-классы и туры с наибольшим числом
          совпадений.
        </p>
        <form
          key={preferences ? 'selected' : 'empty'}
          id="match"
          className={'outlined ' + styles.form}
          onSubmit={submit}
        >
          <fieldset>
            <legend>Ваши интересы</legend>
            <div className="chips">
              {choices.map((tag) => (
                <label key={tag}>
                  <input
                    type="checkbox"
                    name="interest"
                    value={tag}
                    defaultChecked={preferences?.interests.includes(tag)}
                  />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.criteria}>
            <label className="field default">
              Регион
              <select name="region" defaultValue={preferences?.region}>
                <option value="">Все регионы</option>
                {regions.map((region) => (
                  <option key={region}>{region}</option>
                ))}
              </select>
            </label>
            <label className="field default">
              Бюджет на человека, ₽
              <input
                type="number"
                min="1"
                step="1"
                name="budget"
                defaultValue={preferences?.budget || ''}
                placeholder="Без ограничений"
              />
            </label>
            <label className="field default">
              Сколько есть времени
              <select name="hours" defaultValue={preferences?.hours || ''}>
                <option value="">Любая длительность</option>
                {[2, 3, 4, 6, 8, 10].map((hours) => (
                  <option key={hours} value={hours}>
                    До {hours} часов
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" startIcon="spark">
              Подобрать
            </Button>
          </div>
        </form>
      </section>
      <section id="results" aria-live="polite" ref={results}>
        {suggestions &&
          (suggestions.length ?
            <>
              <div className="heading">
                <h2>
                  Подходящие варианты <small>{suggestions.length}</small>
                </h2>
                <Button variant="text" data-clear="" onClick={clear}>
                  Сбросить
                </Button>
              </div>
              <TourGrid items={suggestions} />
            </>
          : <div className="empty">
              <h3>Совпадений нет</h3>
              <p>Попробуйте выбрать другой интерес или увеличить бюджет.</p>
              <Button variant="text" data-clear="" onClick={clear}>
                Очистить подборку
              </Button>
            </div>)}
      </section>
    </>
  );
}
