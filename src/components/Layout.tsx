import { Icon, type IconName } from './Icon'

export const sections = {
  home: 'Главная', crafts: 'Ремёсла', tours: 'Туры', match: 'Подборка',
  saved: 'Избранное', trips: 'Мои поездки'
}
export type Section = keyof typeof sections
const icons: Partial<Record<Section, IconName>> = { match: 'spark', saved: 'heart', trips: 'ticket' }

export function Header({ page }: { page: string }) {
  return <header className="wrap">
    <a className="brand" href="#home"><img src="/mark.svg" width="50" height="42" alt=""/>Кавказ рядом</a>
    <nav aria-label="Меню">
      {(Object.keys(sections) as Section[]).map(key => {
        const icon = icons[key]
        return <a key={key} href={'#' + key} aria-label={sections[key]} aria-current={page === key ? 'page' : undefined}>
          {icon && <Icon name={icon}/>}<span>{sections[key]}</span>
        </a>
      })}
    </nav>
  </header>
}

export function Footer() {
  return <footer className="wrap">
    <span>Кавказ рядом</span><a href="/credits.txt" target="_blank" rel="noopener">Авторы фотографий</a>
  </footer>
}

export function Back({ to }: { to?: Section }) {
  return <a className="back" href={'#' + (to ?? 'home')}><Icon name="left"/>{to ? sections[to] : 'В каталог'}</a>
}

export function Empty({ title, reset }: { title: string, reset?: () => void }) {
  return <div className="empty"><h3>{title}</h3>
    {reset ? <button className="primary" data-reset="" onClick={reset}>Сбросить поиск</button>
      : <a className="primary" href="#home">Открыть каталог</a>}
  </div>
}
