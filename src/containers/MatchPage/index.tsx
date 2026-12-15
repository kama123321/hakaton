import { ContentContainer } from 'components/Layout';
import { Typography } from 'components/Typography';

import { Featured } from './components/Featured';
import { PreferenceForm } from './components/PreferenceForm';
import { Suggestions } from './components/Suggestions';
import { TEXTS } from './constants';
import { useMatchPage } from './hooks/useMatchPage';
import styles from './styles.module.pcss';

export const MatchPage = () => {
  const {
    top,
    preferences,
    suggestions,
    personal,
    results,
    handlePersonalize,
    handleSubmit,
    handleClear,
  } = useMatchPage();
  return (
    <>
      <Featured items={top} onPersonalize={handlePersonalize} />
      <ContentContainer className={styles.match} id="personal" ref={personal}>
        <Typography variant="h2">{TEXTS.title}</Typography>
        <Typography>{TEXTS.description}</Typography>
        <PreferenceForm
          key={preferences ? 'selected' : 'empty'}
          initial={preferences}
          onSubmit={handleSubmit}
        />
      </ContentContainer>
      <ContentContainer id="results" aria-live="polite" ref={results}>
        {suggestions && <Suggestions items={suggestions} onClear={handleClear} />}
      </ContentContainer>
    </>
  );
};
