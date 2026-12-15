import { useRef } from 'react'
import { Icon } from '../components/Icon'
import { TourGrid } from '../catalog/TourCard'
import { monthly, recommend, type Preferences } from '../catalog/selection'
import { PreferenceForm } from '../match/PreferenceForm'
import { useSession } from '../useSession'

function Featured({ personalize }: { personalize: () => void }) {
  const { tours } = useSession()
  const top = monthly(tours)
  if (!top.length) return null
  return <section className="featured">
    <div><h1>{top.length === 3 ? 'Топ-3 месяца' : 'Выбор месяца'}</h1>
      <p>Демонстрационная подборка мастер-классов и туров</p></div>
    <button className="primary" data-personal="" onClick={personalize}>
      <Icon name="spark"/>Подобрать для себя
    </button>
    <TourGrid items={top} ranked/>
  </section>
}

function Suggestions({ preferences, clear }: { preferences: Preferences, clear: () => void }) {
  const { tours } = useSession()
  const items = recommend(tours, preferences)
  if (!items.length) return <div className="empty">
    <h3>Совпадений нет</h3><p>Попробуйте выбрать другой интерес или увеличить бюджет.</p>
    <button className="text" data-clear="" onClick={clear}>Очистить подборку</button>
  </div>
  return <>
    <div className="heading"><h2>Подходящие варианты <small>{items.length}</small></h2>
      <button className="text" data-clear="" onClick={clear}>Сбросить</button>
    </div>
    <TourGrid items={items}/>
  </>
}

interface Props {
  preferences: Preferences | null
  change: (value: Preferences | null) => void
}

export function MatchPage({ preferences, change }: Props) {
  const personal = useRef<HTMLElement>(null)
  const results = useRef<HTMLElement>(null)
  function personalize() {
    personal.current?.scrollIntoView({ behavior: 'smooth' })
    personal.current?.querySelector('input')?.focus({ preventScroll: true })
  }
  return <>
    <Featured personalize={personalize}/>
    <section className="match" id="personal" ref={personal}>
      <h2>Персональная подборка</h2>
      <p>Выберите, что вам интересно. Сначала покажем мастер-классы и туры с наибольшим числом совпадений.</p>
      <PreferenceForm key={preferences ? 'selected' : 'empty'} initial={preferences} onSubmit={value => {
        change(value)
        requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }))
      }}/>
    </section>
    <section id="results" aria-live="polite" ref={results}>
      {preferences && <Suggestions preferences={preferences} clear={() => {
        change(null)
        personal.current?.scrollIntoView()
      }}/>}
    </section>
  </>
}
