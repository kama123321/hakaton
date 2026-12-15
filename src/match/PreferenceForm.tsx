import type { Preferences } from '../catalog/selection'
import { Icon } from '../components/Icon'
import { unique } from '../format'
import { useSession } from '../useSession'

interface Props {
  initial: Preferences | null
  onSubmit: (preferences: Preferences) => void
}

export function PreferenceForm({ initial, onSubmit }: Props) {
  const { tours } = useSession()
  const choices = unique(tours.flatMap(t => t.interests))
  const regions = unique(tours.map(t => t.region))

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    onSubmit({
      interests: values.getAll('interest').map(String),
      budget: Number(values.get('budget')),
      hours: Number(values.get('hours')),
      region: String(values.get('region'))
    })
  }

  return <form id="match" className="panel" onSubmit={submit}>
    <fieldset><legend>Ваши интересы</legend>
      <div className="chips">{choices.map(tag =>
        <label key={tag}>
          <input type="checkbox" name="interest" value={tag} defaultChecked={initial?.interests.includes(tag)}/>
          <span>{tag}</span>
        </label>
      )}</div>
    </fieldset>
    <div className="criteria">
      <label>Регион<select name="region" defaultValue={initial?.region}>
        <option value="">Все регионы</option>
        {regions.map(region => <option key={region}>{region}</option>)}
      </select></label>
      <label>Бюджет на человека, ₽<input type="number" min="1" step="1" name="budget"
        defaultValue={initial?.budget || ''} placeholder="Без ограничений"/></label>
      <label>Сколько есть времени<select name="hours" defaultValue={initial?.hours || ''}>
        <option value="">Любая длительность</option>
        {[2,3,4,6,8,10].map(h => <option key={h} value={h}>До {h} часов</option>)}
      </select></label>
      <button className="primary"><Icon name="spark"/>Подобрать</button>
    </div>
  </form>
}
