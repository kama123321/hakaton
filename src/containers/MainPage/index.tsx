import { ContentContainer } from 'components/Layout';
import { Results } from 'components/Results';

import { Hero } from './components/Hero';
import { Preview } from './components/Preview';
import { SearchForm } from './components/SearchForm';
import { TEXTS } from './constants';
import { useMainPage } from './hooks/useMainPage';

export const MainPage = () => {
  const {
    results,
    items,
    draft,
    frame,
    handleSearch,
    handleReset,
    handleChange,
    handleFrameChange,
  } = useMainPage();
  return (
    <>
      <Hero frame={frame} onChange={handleFrameChange} />
      <SearchForm draft={draft} onChange={handleChange} onSearch={handleSearch} />
      <ContentContainer id="results" ref={results}>
        {items ?
          <Results title={TEXTS.results} items={items} onReset={handleReset} />
        : <>
            <Preview section="crafts" />
            <Preview section="tours" />
          </>
        }
      </ContentContainer>
    </>
  );
};
