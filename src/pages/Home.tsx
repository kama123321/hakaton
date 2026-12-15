import { useRef } from 'react';
import classNames from 'classnames';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Results } from '../components/Results';
import { SearchForm } from '../components/SearchForm';
import { TourGrid } from '../components/TourCard';
import { useTravel, useCatalog } from '../context';
import { titles, kinds } from '../routes';
import { photo } from '../utils/format';
import { available, defaults } from '../utils/selection';
import styles from './Home.module.pcss';

const images = [
  ['carpets', 'Дагестан'],
  ['sulak', 'Сулакский каньон'],
  ['valley', 'Чегемское ущелье'],
  ['hero', 'Горная Ингушетия'],
];

function Hero() {
  const { frame, setFrame } = useCatalog();
  const [image, title] = images[frame];
  const step = (delta: number) => setFrame((frame + delta + images.length) % images.length);
  return (
    <section className={styles.banner}>
      <img
        className={classNames(styles.scenery, image === 'hero' && styles.mirrored)}
        data-image={image}
        src={photo(image)}
        alt=""
      />
      <h1>
        Ремёсла и туры
        <br />
        Северного Кавказа
      </h1>
      <div className={styles.arrows}>
        <span aria-live="polite">
          <Icon name="pin" />
          {title}
        </span>
        <button
          type="button"
          data-step="-1"
          aria-label="Предыдущий пейзаж"
          onClick={() => step(-1)}
        >
          <Icon name="left" />
        </button>
        <button type="button" data-step="1" aria-label="Следующий пейзаж" onClick={() => step(1)}>
          <Icon name="right" />
        </button>
      </div>
    </section>
  );
}

function Preview({ section }: { section: keyof typeof kinds }) {
  const { tours } = useTravel();
  return (
    <>
      <div className="heading">
        <h2>{titles[section]}</h2>
        <Button variant="plain" className={styles.more} href={'#' + section} endIcon="arrow">
          Смотреть все
        </Button>
      </div>
      <TourGrid items={tours.filter((t) => t.kind === kinds[section]).slice(0, 3)} />
    </>
  );
}

export function Home() {
  const { tours } = useTravel();
  const { filters, draft, setFilters, setDraft } = useCatalog();
  const results = useRef<HTMLElement>(null);
  function search() {
    setFilters(draft);
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
  }
  function reset() {
    setFilters(null);
    setDraft(defaults);
    window.scrollTo(0, 0);
  }
  return (
    <>
      <Hero />
      <SearchForm onSearch={search} />
      <section id="results" ref={results}>
        {filters ?
          <Results
            title="Результаты поиска"
            items={tours.filter((t) => available(t, filters))}
            onReset={reset}
          />
        : <>
            <Preview section="crafts" />
            <Preview section="tours" />
          </>
        }
      </section>
    </>
  );
}
