import { useLayoutEffect, useRef, useState } from 'react'
import { SessionContext, useAppState } from './useSession'
import { Header, Footer, Empty } from './components/Layout'
import { CatalogPage, useCatalog } from './pages/CatalogPage'
import { MatchPage } from './pages/MatchPage'
import { TourPage } from './pages/TourPage'
import { TripsPage } from './pages/TripsPage'
import type { Preferences } from './catalog/selection'

export function App() {
  const { session, data, page, id, context, failed, refresh, toast } = useAppState()
  const catalog = useCatalog()
  const [preferences, setPreferences] = useState<Preferences | null>(null)
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!data && !failed) return
    const heading = main.current?.querySelector('h1')?.innerText.replace('\n', ' ')
    document.title = (heading || 'Каталог') + ' — Кавказ рядом'
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [data, failed])

  function content() {
    if (failed) return <div className="empty">
      <p>Не удалось загрузить поездки.</p>
      <button className="primary" data-retry="" onClick={() => refresh()}>Повторить</button>
    </div>
    if (!data) return 'Загружаем маршруты…'
    switch (page) {
      case 'home':
      case 'crafts':
      case 'tours':
      case 'saved':
        return <CatalogPage catalog={catalog}/>
      case 'match':
        return <MatchPage preferences={preferences} change={setPreferences}/>
      case 'tour': {
        const tour = data.tours.find(item => item.id === id)
        if (tour) return <TourPage tour={tour} context={context} filters={catalog.filters}/>
        break
      }
      case 'trips':
        return <TripsPage/>
      case 'booking':
        return <TripsPage code={id ?? ''}/>
    }
    return <Empty title="Страница не найдена"/>
  }

  return <SessionContext.Provider value={session}>
    <Header page={page}/>
    <main ref={main} className="wrap" tabIndex={-1}>{content()}</main>
    <Footer/>
    <div id="toast" role="status">{toast?.message}</div>
  </SessionContext.Provider>
}
