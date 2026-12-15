import { useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { Hero } from '../catalog/Hero'
import { Results } from '../catalog/Results'
import { SearchForm } from '../catalog/SearchForm'
import { TourGrid } from '../catalog/TourCard'
import { available, defaults, type Filters } from '../catalog/selection'
import { unique } from '../format'
import { useSession } from '../useSession'

const titles = { crafts: 'Ремесленные мастер-классы', tours: 'Туры по регионам' }
const kinds = { crafts: 'craft', tours: 'tour' }

export function useCatalog() {
  const [frame, setFrame] = useState(0)
  const [draft, setDraft] = useState(defaults)
  const [filters, setFilters] = useState<Filters | null>(null)
  const [order, sort] = useState('')
  const [active, setActive] = useState({ crafts: '', tours: '' })
  return { frame, setFrame, draft, setDraft, filters, setFilters, order, sort, active, setActive }
}

function Preview({ section }: { section: keyof typeof titles }) {
  const { tours } = useSession()
  const items = tours.filter(t => t.kind === kinds[section]).slice(0, 3)
  return <>
    <div className="heading"><h2>{titles[section]}</h2>
      <a className="more" href={'#' + section}>Смотреть все <Icon name="arrow"/></a>
    </div>
    <TourGrid items={items}/>
  </>
}

export function CatalogPage({ catalog }: { catalog: ReturnType<typeof useCatalog> }) {
  const { page, tours, saved } = useSession()
  const { frame, setFrame, draft, setDraft, filters, setFilters, active, setActive, order, sort } = catalog
  const results = useRef<HTMLElement>(null)
  const sorting = { order, sort }

  function reset() {
    setFilters(null)
    setDraft(defaults)
    window.scrollTo(0, 0)
  }

  if (page === 'home') return <>
    <Hero frame={frame} change={setFrame}/>
    <SearchForm draft={draft} change={setDraft} search={() => {
      setFilters(draft)
      requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }))
    }}/>
    <section id="results" ref={results}>
      {filters ? <Results title="Результаты поиска" items={tours.filter(t => available(t, filters))}
        {...sorting} reset={reset}/> : <><Preview section="crafts"/><Preview section="tours"/></>}
    </section>
  </>

  if (page === 'saved') return <section id="results">
    <Results title="Избранное" items={tours.filter(t => saved.has(t.id))} {...sorting}
      emptyText="Сохраните мастер-класс или тур сердечком"/>
  </section>

  const section = page === 'crafts' ? 'crafts' : 'tours'
  const field = section === 'crafts' ? 'category' : 'region'
  const label = section === 'crafts' ? 'Все ремёсла' : 'Все регионы'
  const items = tours.filter(t => t.kind === kinds[section])
  const values = ['', ...unique(items.map(t => t[field]))]
  const selected = active[section]
  return <section id="results">
    <Results title={titles[section]} items={items.filter(t => !selected || t[field] === selected)} {...sorting}>
      <div className="chips" role="group" aria-label={label}>
        {values.map(value => <button key={value} data-filter={value} aria-pressed={value === selected}
          onClick={() => setActive({ ...active, [section]: value })}>{value || label}</button>)}
      </div>
    </Results>
  </section>
}
