import classNames from 'classnames/bind';
import { useRef } from 'react';

import { useAppDispatch, useAppSelector } from 'hooks/store';
import { setPreferences } from 'store/slices/catalog';

import { Featured } from './components/Featured';
import { PreferenceForm } from './components/PreferenceForm';
import { Suggestions } from './components/Suggestions';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

export const MatchPage = () => {
  const preferences = useAppSelector((state) => state.catalog.preferences);
  const dispatch = useAppDispatch();
  const personal = useRef<HTMLElement>(null);
  const results = useRef<HTMLElement>(null);
  function personalize() {
    personal.current?.scrollIntoView({ behavior: 'smooth' });
    personal.current?.querySelector('input')?.focus({ preventScroll: true });
  }
  return (
    <>
      <Featured personalize={personalize} />
      <section className={cx('match')} id="personal" ref={personal}>
        <h2>Персональная подборка</h2>
        <p>
          Выберите, что вам интересно. Сначала покажем мастер-классы и туры с наибольшим числом
          совпадений.
        </p>
        <PreferenceForm
          key={preferences ? 'selected' : 'empty'}
          initial={preferences}
          onSubmit={(value) => {
            dispatch(setPreferences(value));
            requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
          }}
        />
      </section>
      <section id="results" aria-live="polite" ref={results}>
        {preferences && (
          <Suggestions
            preferences={preferences}
            clear={() => {
              dispatch(setPreferences(null));
              personal.current?.scrollIntoView();
            }}
          />
        )}
      </section>
    </>
  );
};
