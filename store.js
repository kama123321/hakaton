import { DatabaseSync } from 'node:sqlite'
import { randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'

export class Problem extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' }).format(new Date())

// Относительные даты нужны только для демонстрационного набора.
function loadTours(baseDay) {
  const tours = JSON.parse(readFileSync(new URL('./data/tours.json', import.meta.url), 'utf8'))
  const ids = new Set()
  for (const tour of tours) {
    if (ids.has(tour.id) || !/^[a-z0-9-]+$/.test(tour.id) ||
        !['craft','tour'].includes(tour.kind) || !Number.isFinite(tour.hours) || tour.hours <= 0 ||
        ![tour.includes,tour.interests].every(list => Array.isArray(list) && list.length &&
          list.every(value => typeof value === 'string' && value.trim())) ||
        !Number.isSafeInteger(tour.price) || tour.price <= 0 ||
        !['title','region','summary','details','category','image','duration'].every(k => typeof tour[k] === 'string' && tour[k].trim()))
      throw Error('Проверьте данные маршрута ' + tour.id)
    ids.add(tour.id)
    const dates = {}
    for (let [date, count] of Object.entries(tour.dates)) {
      if (/^\+\d+$/.test(date)) date = new Date(Date.parse(baseDay) + Number(date) * 86400000).toISOString().slice(0,10)
      if (!/^\d{4}-\d\d-\d\d$/.test(date) || new Date(date).toISOString().slice(0,10) !== date ||
          date in dates || !Number.isSafeInteger(count) || count < 0) throw Error('Ошибка расписания ' + tour.id)
      dates[date] = count
    }
    tour.dates = dates
  }
  return tours
}

export function openStore(filename) {
  const db = new DatabaseSync(filename)
  db.exec('PRAGMA busy_timeout=3000')
  db.exec('CREATE TABLE IF NOT EXISTS demo (id INTEGER PRIMARY KEY, baseDay TEXT NOT NULL)')
  db.prepare('INSERT OR IGNORE INTO demo VALUES (1,?)').run(today())
  const tours = loadTours(db.prepare('SELECT baseDay FROM demo WHERE id=1').get().baseDay)
  db.exec('CREATE TABLE IF NOT EXISTS bookings (' +
    'code TEXT PRIMARY KEY, owner TEXT NOT NULL, requestId TEXT NOT NULL, tour TEXT NOT NULL, ' +
    'title TEXT NOT NULL, day TEXT NOT NULL, people INTEGER NOT NULL CHECK(people>0), ' +
    'name TEXT NOT NULL, phone TEXT NOT NULL, total INTEGER NOT NULL, cancelled INTEGER DEFAULT 0, ' +
    'UNIQUE(owner,requestId)) STRICT')
  db.exec('CREATE INDEX IF NOT EXISTS by_day ON bookings(tour,day,cancelled)')
  const used = db.prepare('SELECT coalesce(sum(people),0) AS n FROM bookings WHERE tour=? AND day=? AND cancelled=0')
  const history = db.prepare('SELECT code,tour,title,day,people,total,cancelled FROM bookings WHERE owner=? ORDER BY rowid DESC')
  const remaining = (t, day) => Math.max(0, t.dates[day] - used.get(t.id, day).n)

  function state(owner) {
    return {
      tours: tours.map(t => ({...t, dates: Object.fromEntries(Object.keys(t.dates)
        .filter(day => day >= today()).sort().map(day => [day, remaining(t, day)]))})),
      bookings: history.all(owner)
    }
  }

  function book(owner, input) {
    const {tour, day, people, name, phone, requestId} = input ?? {}
    if (typeof requestId !== 'string' || !/^[\da-f-]{36}$/i.test(requestId)) throw new Problem('Обновите страницу заявки.')
    if (typeof name !== 'string' || (name.match(/\p{L}/gu)?.length ?? 0)<2 || !/^\p{L}[\p{L}\p{M} .’'-]{1,79}$/u.test(name.trim()))
      throw new Problem('Укажите имя, минимум две буквы.')
    if (typeof phone !== 'string' || !/^\+?[\d ()-]{10,24}$/.test(phone.trim()) ||
        !/^\d{10,15}$/.test(phone.replace(/\D/g,''))) throw new Problem('Проверьте номер телефона.')
    if (!Number.isSafeInteger(people) || people < 1) throw new Problem('Укажите количество участников.')
    const t = tours.find(t => t.id === tour)
    if (!t || typeof day !== 'string' || !Object.hasOwn(t.dates, day) || day < today())
      throw new Problem('Эта дата недоступна.')
    // Захватываем запись до проверки остатка. Повтор того же запроса вернёт исходный номер.
    db.exec('BEGIN IMMEDIATE')
    try {
      const prev = db.prepare('SELECT * FROM bookings WHERE owner=? AND requestId=?').get(owner, requestId)
      if (prev && (prev.tour !== tour || prev.day !== day || prev.people !== people ||
          prev.name !== name.trim() || prev.phone !== phone.trim())) throw new Problem('Заявка уже оформлена. Проверьте раздел «Мои поездки».',409)
      let code = prev?.code
      if (!prev) {
        const free = remaining(t,day)
        if (people > free) throw new Problem('Недостаточно мест. Осталось ' + free + '. Выберите другую дату или измените число участников.',409)
        code = 'KR-' + randomBytes(5).toString('hex').toUpperCase()
        db.prepare('INSERT INTO bookings(code,owner,requestId,tour,title,day,people,name,phone,total) VALUES (?,?,?,?,?,?,?,?,?,?)')
          .run(code,owner,requestId,tour,t.title,day,people,name.trim(),phone.trim(),t.price*people)
      }
      db.exec('COMMIT')
      return code
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }
  }

  function cancel(owner,code) {
    const result = db.prepare('UPDATE bookings SET cancelled=1 WHERE code=? AND owner=? AND cancelled=0 AND day>=?').run(code,owner,today())
    if (!result.changes) throw new Problem('Бронь недоступна для отмены.',409)
  }
  return {state,book,cancel,close:()=>db.close()}
}
