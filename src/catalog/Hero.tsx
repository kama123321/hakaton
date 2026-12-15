import { photo } from '../format'
import { Icon } from '../components/Icon'

const images = [['hero', 'Горная Ингушетия'], ['sulak', 'Сулакский каньон'], ['valley', 'Чегемское ущелье']]

export function Hero({ frame, change }: { frame: number, change: (index: number) => void }) {
  const [image, title] = images[frame]
  const step = (delta: number) => change((frame + delta + images.length) % images.length)
  return <section className="banner">
    <img className={'scenery ' + image} src={photo(image)} alt=""/>
    <h1>Ремёсла и туры<br/>Северного Кавказа</h1>
    <div className="arrows">
      <span><Icon name="pin"/>{title}</span>
      <button data-step="-1" aria-label="Предыдущий пейзаж" onClick={() => step(-1)}><Icon name="left"/></button>
      <button data-step="1" aria-label="Следующий пейзаж" onClick={() => step(1)}><Icon name="right"/></button>
    </div>
  </section>
}
