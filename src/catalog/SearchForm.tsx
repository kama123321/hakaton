import { Icon, type IconName } from '../components/Icon'
import { date, persons, unique } from '../format'
import { useSession } from '../useSession'
import type { Filters } from './selection'

interface PickerProps {
  name: keyof Filters
  icon: IconName
  label: string
  value: string | number
  options: [string | number, string][]
  onChange: (value: string) => void
}

function Picker({ name, icon, label, value, options, onChange }: PickerProps) {
  return <label className="picker">
    <Icon name={icon}/><span>{label}<strong>{options.find(([v]) => v === value)?.[1]}</strong></span>
    <Icon name="down"/>
    <select name={name} aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  </label>
}

interface SearchProps {
  draft: Filters
  change: (value: Filters) => void
  search: () => void
}

export function SearchForm({ draft, change, search }: SearchProps) {
  const { tours } = useSession()
  const days = unique(tours.flatMap(t => Object.keys(t.dates))).sort()
  const regions = unique(tours.map(t => t.region))
  const capacity = Math.max(12, ...tours.flatMap(t => Object.values(t.dates)), draft.people)
  return <form id="search" onSubmit={event => { event.preventDefault(); search() }}>
    <Picker name="region" icon="pin" label="Куда" value={draft.region}
      options={[['', 'Все регионы'], ...regions.map((r): [string, string] => [r, r])]}
      onChange={region => change({ ...draft, region })}/>
    <Picker name="day" icon="calendar" label="Когда" value={draft.day}
      options={[['', 'Любая дата'], ...days.map((d): [string, string] => [d, date(d)])]}
      onChange={day => change({ ...draft, day })}/>
    <Picker name="people" icon="users" label="Участники" value={draft.people}
      options={Array.from({ length: Math.min(capacity, 100) }, (_, n) => [n + 1, persons(n + 1)])}
      onChange={v => change({ ...draft, people: Number(v) })}/>
    <button className="primary"><Icon name="search"/>Найти</button>
  </form>
}
