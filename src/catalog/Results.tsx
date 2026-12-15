import type { Tour } from '../api'
import { Icon } from '../components/Icon'
import { Empty } from '../components/Layout'
import { TourGrid } from './TourCard'

interface ResultsProps {
  title: string
  items: Tour[]
  order: string
  sort: (order: string) => void
  reset?: () => void
  children?: React.ReactNode
  emptyText?: string
}

function Sorting({ order, sort }: Pick<ResultsProps, 'order' | 'sort'>) {
  return <label className="sort"><Icon name="sort"/>
    <select id="sort" aria-label="Сортировка" value={order} onChange={e => sort(e.target.value)}>
      <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option>
      <option value="desc">Сначала дороже</option>
    </select>
  </label>
}

export function Results({ title, items, order, sort, reset, children, emptyText }: ResultsProps) {
  const Heading = reset ? 'h2' : 'h1'
  const list = order ? [...items].sort((a,b) => (a.price - b.price) * (order === 'asc' ? 1 : -1)) : items
  return <>
    <div className="heading">
      <Heading>{title} <small>{list.length}</small></Heading>
      {reset && <button className="text" data-reset="" onClick={reset}>Сбросить</button>}
      <Sorting order={order} sort={sort}/>
    </div>
    {children}
    {list.length ? <TourGrid items={list}/> :
      <Empty title={emptyText ?? 'Под эти условия нет свободных мест'} reset={reset}/>}
  </>
}
