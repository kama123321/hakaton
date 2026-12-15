import { Results } from '../components/Results';
import { useCatalog, useTravel } from '../context';
import { kinds, titles, sections } from '../routes';
import { unique } from '../utils/format';

export function Catalog({ section }: { section: keyof typeof kinds }) {
  const { tours } = useTravel();
  const { active, setActive } = useCatalog();
  const field = section === 'crafts' ? 'category' : 'region';
  const label = section === 'crafts' ? 'Все ремёсла' : 'Все регионы';
  const items = tours.filter((tour) => tour.kind === kinds[section]);
  const selected = active[section];
  const options = ['', ...unique(items.map((tour) => tour[field]))];
  const filtered = items.filter((tour) => !selected || tour[field] === selected);

  return (
    <section id="results">
      <Results title={titles[section]} items={filtered}>
        <div className="chips" role="group" aria-label={label}>
          {options.map((value) => (
            <button
              type="button"
              key={value}
              data-filter={value}
              aria-pressed={value === selected}
              onClick={() => setActive({ ...active, [section]: value })}
            >
              {value || label}
            </button>
          ))}
        </div>
      </Results>
    </section>
  );
}

export function Saved() {
  const { tours } = useTravel();
  const { saved } = useCatalog();
  return (
    <Results
      title={sections.saved}
      items={tours.filter((t) => saved.includes(t.id))}
      emptyText="Сохраните мастер-класс или тур сердечком"
    />
  );
}
