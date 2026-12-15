import { available, recommend, monthly } from './catalog.js'

const main = document.querySelector('main')
const nav = document.querySelector('nav')
const dialog = document.querySelector('dialog')
const paths = {
  spark:'M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9ZM19 2v6m-3-3h6',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
  users:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 4 5v2',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  heart:'M12 21 3.8 13C-2 6.7 6.4-.7 12 6.5 17.6-.7 26 6.7 20.2 13Z',
  ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM15 5v2m0 4v2m0 4v2',
  right:'m9 6 6 6-6 6', left:'m15 6-6 6 6 6', down:'m6 9 6 6 6-6',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  arrow:'M4 12h16m-6-6 6 6-6 6', close:'M6 6l12 12M6 18 18 6',
  check:'m4 12 5 5L20 6', sort:'M8 20V4L4 8m12-4v16l4-4'
}
const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const price = n => new Intl.NumberFormat('ru-RU').format(n)+' ₽'
const date = (d,full=false) => new Date(d+'T12:00:00Z').toLocaleDateString('ru-RU',
  {day:'numeric', month:full?'long':'short', year:full?'numeric':undefined,timeZone:'UTC'})
const plural = (n,one,few,many) => n+' '+(n%100>=11 && n%100<=14 ? many : n%10===1 ? one : [2,3,4].includes(n%10) ? few : many)
const seats = n => plural(n,'место','места','мест')
const persons = n => plural(n,'человек','человека','человек')
const photo = id => '/images/'+encodeURIComponent(id)+'.webp'
const unique = a => [...new Set(a)]
const favorites = new Set(JSON.parse(localStorage.getItem('saved') || '[]'))
let tours = [], bookings = [], frame = 0, selection, timer, page, order = ''
const defaults = {region:'', day:'', people:1}
let filters = {...defaults}
let draft = {...defaults}
let searched = false
let craftCategory = '', tourRegion = ''
let preferences = null
const sections = {home:'Главная',crafts:'Ремёсла',tours:'Туры',match:'Подборка',saved:'Избранное',trips:'Мои поездки'}
const images = [['hero','Горная Ингушетия'],['sulak','Сулакский каньон'],['valley','Чегемское ущелье']]
function notify(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  clearTimeout(timer)
  timer = setTimeout(()=>toast.textContent='',3000)
}
async function request(path,body) {
  const res = await fetch('/api/'+path,body ? {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  }: {})
  const data = await res.json()
  if (!res.ok) throw Object.assign(new Error(data.error),{status:res.status})
  return data
}
function menu() {
  const icons = {match:'spark',saved:'heart',trips:'ticket'}
  nav.innerHTML = Object.entries(sections).map(([key,title])=>
    `<a href="#${key}" aria-label="${title}" ${page===key?'aria-current="page"':''}>${icons[key]?icon(icons[key]):''}<span>${title}</span></a>`).join('')
}
function favorite(t) {
  const saved = favorites.has(t.id)
  return `<button type="button" class="heart" data-fav="${t.id}" aria-pressed="${saved}" aria-label="${saved?'Удалить из избранного':'В избранное'} — ${esc(t.title)}">${icon('heart')}</button>`
}
function card(t,rank) {
  return `<article class="card">
    <div class="cover"><img src="${photo(t.image)}" alt="${esc(t.title)}">
      <span class="tag">${rank?`№ ${rank} · `:''}${esc(t.category)}</span>${favorite(t)}</div>
    <div class="meta">${icon('pin')}${esc(t.region)} <span></span>${icon('clock')}${esc(t.duration)}</div>
    <h3><a href="#tour/${t.id}/${page}">${esc(t.title)}</a></h3>
    ${t.matches?.length?`<div class="reason">${icon('spark')}${t.matches.map(esc).join(' · ')}</div>`:''}
    <p>${esc(t.summary)}</p>
    <div class="line"><div><b>${price(t.price)}</b> за человека</div>${Object.values(t.dates).some(Boolean)?icon('arrow'):'Нет мест'}</div>
  </article>`
}
function hero() {
  const [img,title] = images[frame]
  return `<img class="scenery ${img}" src="${photo(img)}" alt="">
    <h1>Ремёсла и туры<br>Северного Кавказа</h1>
    <div class="arrows"><span>${icon('pin')}${title}</span>
    <button data-step="-1" aria-label="Предыдущий пейзаж">${icon('left')}</button>
    <button data-step="1" aria-label="Следующий пейзаж">${icon('right')}</button></div>`
}
function picker(key,i,title,selected,options) {
  return `<label class="picker">${icon(i)}<span>${title}<strong>${esc(options.find(([v])=>v===selected)?.[1])}</strong></span>${icon('down')}
    <select name="${key}" aria-label="${title}">${options.map(([v,label])=>`<option value="${esc(v)}" ${selected===v?'selected':''}>${esc(label)}</option>`).join('')}</select></label>`
}
function search() {
  const days = unique(tours.flatMap(t=>Object.keys(t.dates))).sort()
  const capacity = Math.max(12,...tours.flatMap(t=>Object.values(t.dates)),draft.people)
  return picker('region','pin','Куда',draft.region,[['','Все регионы'],...unique(tours.map(t=>t.region)).map(r=>[r,r])])+
    picker('day','calendar','Когда',draft.day,[['','Любая дата'],...days.map(d=>[d,date(d,true)])])+
    picker('people','users','Участники',draft.people,Array.from({length:Math.min(capacity,100)},(_,n)=>[n+1,persons(n+1)]))+
    `<button class="primary">${icon('search')}Найти</button>`
}
function grid(list) {
  return `<div class="grid">${list.map(t=>card(t)).join('')}</div>`
}
function sorting() {
  return `<label class="sort">${icon('sort')}<select id="sort" aria-label="Сортировка">
    <option value="">По умолчанию</option><option value="asc" ${order==='asc'?'selected':''}>Сначала дешевле</option>
    <option value="desc" ${order==='desc'?'selected':''}>Сначала дороже</option></select></label>`
}
function preview(kind,title,href) {
  const list = tours.filter(t=>t.kind===kind)
  return `<div class="heading"><h2>${title}</h2><a class="more" href="#${href}">Смотреть все ${icon('arrow')}</a></div>
    ${grid(list.slice(0,3))}`
}
function chips(options,active,label) {
  return `<div class="chips" role="group" aria-label="${label}">${options.map(value=>
    `<button data-filter="${esc(value)}" aria-pressed="${value===active}">${esc(value || label)}</button>`).join('')}</div>`
}
function results() {
  const home = page==='home'
  const saved = page==='saved'
  const craft = page==='crafts'
  if(home && !searched) {
    return preview('craft','Ремесленные мастер-классы','crafts')+preview('tour','Туры по регионам','tours')
  }
  let list, controls = ''
  if(home) list = tours.filter(t=>available(t,filters))
  else if(saved) list = tours.filter(t=>favorites.has(t.id))
  else {
    const key = craft?'category':'region'
    const active = craft?craftCategory:tourRegion
    list = tours.filter(t=>t.kind===(craft?'craft':'tour'))
    controls = chips(['',...unique(list.map(t=>t[key]))],active,craft?'Все ремёсла':'Все регионы')
    if(active) list = list.filter(t=>t[key]===active)
  }
  if(order) list.sort((a,b)=>(a.price-b.price)*(order==='asc'?1:-1))
  const title = home?'Результаты поиска':saved?'Избранное':craft?'Ремесленные мастер-классы':'Туры по регионам'
  const tag = home?'h2':'h1'
  return `<div class="heading"><${tag}>${title} <small>${list.length}</small></${tag}>
    ${home?'<button class="text" data-reset>Сбросить</button>':''}${sorting()}</div>
    ${controls}${list.length?grid(list):empty(saved?'Сохраните мастер-класс или тур сердечком':'Под эти условия нет свободных мест',saved)}`
}
function empty(text,link=true) {
  return `<div class="empty"><h3>${text}</h3>${link?'<a class="primary" href="#home">Открыть каталог</a>':'<button class="primary" data-reset>Сбросить поиск</button>'}</div>`
}
function catalog() {
  main.innerHTML = (page==='home'?`<section class="banner">${hero()}</section><form id="search">${search()}</form>`:'')+
    `<section id="results">${results()}</section>`
}
function suggestions() {
  if(!preferences) return ''
  const list = recommend(tours,preferences)
  if(!list.length) return `<div class="empty"><h3>Совпадений нет</h3><p>Попробуйте выбрать другой интерес или увеличить бюджет.</p>
    <button class="text" data-clear>Очистить подборку</button></div>`
  return `<div class="heading"><h2>Подходящие варианты <small>${list.length}</small></h2>
    <button class="text" data-clear>Сбросить</button></div>${grid(list)}`
}
function featured() {
  const top = monthly(tours)
  if(!top.length) return ''
  return `<section class="featured">
    <div><h1>${top.length===3?'Топ-3 месяца':'Выбор месяца'}</h1>
    <p>Демонстрационная подборка мастер-классов и туров</p></div>
    <button class="primary" data-personal>${icon('spark')}Подобрать для себя</button>
    <div class="grid">${top.map((t,i)=>card(t,i+1)).join('')}</div>
    </section>`
}
function matchPage() {
  const current = preferences || {interests:[],region:'',hours:'',budget:''}
  const choices = unique(tours.flatMap(t=>t.interests))
  const regions = unique(tours.map(t=>t.region))
  main.innerHTML = featured()+`<section class="match" id="personal">
    <h2>Персональная подборка</h2>
    <p>Выберите, что вам интересно. Сначала покажем мастер-классы и туры с наибольшим числом совпадений.</p>
    <form id="match" class="panel">
      <fieldset><legend>Ваши интересы</legend><div class="chips">${choices.map(tag=>
        `<label><input type="checkbox" name="interest" value="${esc(tag)}" ${current.interests.includes(tag)?'checked':''}><span>${esc(tag)}</span></label>`).join('')}</div></fieldset>
      <div class="criteria">
        <label>Регион<select name="region"><option value="">Все регионы</option>
        ${regions.map(r=>`<option ${r===current.region?'selected':''}>${esc(r)}</option>`).join('')}</select></label>
        <label>Бюджет на человека, ₽<input type="number" min="1" step="1" name="budget" value="${current.budget||''}" placeholder="Без ограничений"></label>
        <label>Сколько есть времени<select name="hours"><option value="">Любая длительность</option>
        ${[2,3,4,6,8,10].map(h=>`<option value="${h}" ${h===current.hours?'selected':''}>До ${h} часов</option>`).join('')}</select></label>
        <button class="primary">${icon('spark')}Подобрать</button>
      </div>
    </form></section><section id="results" aria-live="polite">${suggestions()}</section>`
}
function back(href,label) {
  return `<a class="back" href="#${href}">${icon('left')}${label}</a>`
}
function detail(t,preferred,from) {
  const origin = Object.hasOwn(sections,from) ? from : t.kind==='craft'?'crafts':'tours'
  const count = origin==='home' ? filters.people : 1
  const days = Object.keys(t.dates)
  const day = [preferred,origin==='home'?filters.day:'',...days].find(d=>t.dates[d]>=count) || days.find(d=>t.dates[d])
  selection = {tour:t.id, day, people:Math.min(count,t.dates[day]||1), requestId:crypto.randomUUID()}
  main.innerHTML = back(origin,sections[origin])+`<div class="detail">
    <section><div class="cover"><img src="${photo(t.image)}" alt="${esc(t.title)}">${favorite(t)}</div>
    <div class="meta">${icon('pin')}${esc(t.region)} <span></span>${icon('clock')}${esc(t.duration)} <span></span>${esc(t.category)}</div>
    <h1>${esc(t.title)}</h1><p>${esc(t.details)}</p>
    <h3>Что входит в стоимость</h3>
    <ul class="included">${t.includes.map(item=>`<li>${icon('check')}${esc(item)}</li>`).join('')}</ul></section>
    <section class="panel"><div class="cost"><b>${price(t.price)}</b> за человека</div>
    <h3>${t.kind==='craft'?'Дата занятия':'Дата поездки'}</h3><div class="dates">${days.map(d=>`<button data-day="${d}" aria-pressed="${day===d}" ${t.dates[d]?'':'disabled'}>
    ${date(d,true)}<small>${t.dates[d]?seats(t.dates[d]):'Нет мест'}</small></button>`).join('')}</div>
    ${day?`<div class="line"><b>Участники</b><div class="counter"><button data-add="-1" aria-label="Убрать участника">−</button>
    <input id="people" type="number" min="1" value="${selection.people}" aria-label="Количество участников">
    <button data-add="1" aria-label="Добавить участника">+</button></div></div>
    <div id="amount" aria-live="polite"></div><button class="primary wide" id="book">Забронировать ${icon('arrow')}</button>`:
    '<p>Свободных мест нет. Выберите другой маршрут.</p>'}
    </section></div>`
  if(day) updateTotal()
}
const chosen = () => tours.find(t=>t.id===selection.tour)
function updateTotal() {
  const input = main.querySelector('#people')
  const t = chosen()
  const max = t.dates[selection.day]
  const n = selection.people = input.valueAsNumber
  input.max = max
  const ok = Number.isInteger(n) && n>0 && n<=max
  document.querySelector('#book').disabled = !ok
  main.querySelector('[data-add="-1"]').disabled = n<=1
  main.querySelector('[data-add="1"]').disabled = n>=max
  main.querySelector('#amount').innerHTML = ok ? `<div class="line">${price(t.price)} × ${n}<b>${price(t.price*n)}</b></div>`:
   `<p class="error">Укажите целое число от 1 до ${max}. Свободно ${seats(max)}.</p>`
}

function modal(title,content) {
  dialog.innerHTML = `<button type="button" class="close" aria-label="Закрыть">${icon('close')}</button><h2 id="modal-title">${title}</h2>${content}`
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.showModal()
}
function checkout() {
  const t = chosen()
  const data = selection
  modal('Оформление брони',`<p>${esc(t.title)}<br>${date(data.day,true)}, ${persons(data.people)}</p>
    <form><label>Ваше имя<input name="name" autocomplete="given-name" placeholder="Например, Алина" minlength="2" maxlength="80" required autofocus></label>
    <label>Контактный телефон<input type="tel" autocomplete="tel" name="phone" placeholder="+7 900 000-00-00" maxlength="24" required></label>
    <div class="line">Итого<b>${price(t.price*data.people)}</b></div>
    <p class="error" role="alert"></p><button class="primary wide">Подтвердить бронирование</button>
    <small>Демо без оплаты и СМС. Используйте вымышленные контакты.</small></form>`)
  const form = dialog.querySelector('form')
  form.oninput = () => { form.querySelector('.error').textContent='' }
  form.onsubmit = async e => {
    e.preventDefault()
    const submit = form.querySelector('button')
    submit.disabled = true
    try {
      const result = await request('book',{...data,...Object.fromEntries(new FormData(form))})
      dialog.close()
      location.hash='booking/'+result.code
    } catch (error) {
      if (error.status===409) {
        dialog.close()
        await render()
        notify(error.message)
      } else {
        form.querySelector('.error').textContent=error.status?error.message:'Нет связи. Повторите попытку.'
        submit.disabled=false
      }
    }
  }
}
function receipt(b,single) {
  const t = tours.find(t=>t.id===b.tour)
  const left = t?.dates[b.day]
  return `<article class="receipt panel">
    <div class="line"><strong class="status ${b.cancelled?'cancelled':''}">${icon(b.cancelled?'close':'check')}${b.cancelled?'Отменено':'Подтверждено'}</strong>
    <span>№ ${b.code}</span></div>
    <h2>${esc(b.title)}</h2>
    <p>${date(b.day,true)} · ${persons(b.people)}</p>
    <div class="line">Итоговая стоимость<b>${price(b.total)}</b></div>
    ${left!=null?`<a class="back" href="#tour/${b.tour}/${b.day}">На эту дату свободно ${seats(left)} ${icon('arrow')}</a>`:''}
    <div class="actions">${single?'<a class="primary" href="#trips">Мои поездки</a>':`<a class="primary" href="#booking/${b.code}">Подробнее</a>`}
    ${!b.cancelled && left!=null?`<button class="text" data-cancel="${b.code}">Отменить бронь</button>`:''}</div>
    </article>`
}
function cancel(code) {
  const b = bookings.find(b=>b.code===code)
  modal('Отменить бронь?',`<p>${esc(b.title)}, ${date(b.day,true)}. После отмены освободится ${seats(b.people)}.</p>
    <button class="primary wide" id="confirm">Да, отменить бронь</button><button class="text wide" id="keep">Оставить бронь</button>`)
  dialog.querySelector('#keep').onclick=()=>dialog.close()
  dialog.querySelector('#confirm').onclick=async e=>{
    e.currentTarget.disabled=true
    try {
      await request('cancel',{code})
      notify('Бронь отменена. Места снова доступны.')
    } catch (err) { notify(err.status?err.message:'Ошибка связи. Проверьте статус брони.') }
    dialog.close()
    await render()
  }
}
let generation = 0
async function render() {
  const current = ++generation
  dialog.close()
  try {
    const data = await request('state')
    if(current!==generation)return
    tours = data.tours
    bookings = data.bookings
    const [route,id,context] = location.hash.slice(1).split('/')
    page = route || 'home'
    menu()
    const tour = tours.find(t=>t.id===id)
    const b = bookings.find(b=>b.code===id)
    if(['home','crafts','tours','saved'].includes(page)) catalog()
    else if(page==='match') matchPage()
    else if(page==='tour' && tour) detail(tour,context?.startsWith('20')?context:undefined,context)
    else if(page==='trips') main.innerHTML=back('home','В каталог')+'<h1>Мои поездки</h1>'+
      (bookings.length?`<section class="history">${bookings.map(b=>receipt(b,false)).join('')}</section>`:empty('У вас пока нет поездок'))
    else if(page==='booking' && b) main.innerHTML=back('home','В каталог')+`<div class="single"><h1>${b.cancelled?'Бронь отменена':'Бронь подтверждена'}</h1>${receipt(b,true)}</div>`
    else main.innerHTML=empty('Страница не найдена')
    document.title=(main.querySelector('h1')?.innerText.replace('\n',' ') || sections[page] || 'Каталог')+' — Кавказ рядом'
    window.scrollTo(0,0)
    main.focus({preventScroll:true})
  } catch(e) {
    console.error(e)
    main.innerHTML='<div class="empty"><p>Не удалось загрузить поездки.</p><button class="primary" data-retry>Повторить</button></div>'
  }
}
main.addEventListener('change',e=>{
  if(e.target.closest('#search')){
    draft[e.target.name]=e.target.name==='people'?Number(e.target.value):e.target.value
    const name=e.target.name
    main.querySelector('#search').innerHTML=search()
    main.querySelector('select[name="'+name+'"]').focus({preventScroll:true})
  }
  if(e.target.id==='sort') {
    order=e.target.value
    main.querySelector('#results').innerHTML=results()
  }
})
main.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='match') {
    const values = new FormData(e.target)
    preferences = {interests:values.getAll('interest'),budget:Number(values.get('budget')),
      hours:Number(values.get('hours')),region:values.get('region')}
    const section = main.querySelector('#results')
    section.innerHTML=suggestions()
    section.scrollIntoView({block:'start',behavior:'smooth'})
    return
  }
  searched=true
  filters={...draft}
  const section=main.querySelector('#results')
  section.innerHTML=results()
  section.scrollIntoView({block:'start',behavior:'smooth'})
})
main.addEventListener('input',e=>{ if(e.target.id==='people') updateTotal() })
main.addEventListener('click',e=>{
  const btn = e.target.closest('button')
  if(!btn)return
  const d=btn.dataset
  if('retry' in d) render()
  if(d.step) {
    frame=(frame+Number(d.step)+images.length)%images.length
    main.querySelector('.banner').innerHTML=hero()
  }
  if('personal' in d) {
    main.querySelector('#personal').scrollIntoView({behavior:'smooth'})
    main.querySelector('#match input').focus({preventScroll:true})
  }
  if('filter' in d) {
    if(page==='crafts') craftCategory=d.filter
    else tourRegion=d.filter
    main.querySelector('#results').innerHTML=results()
  }
  if('clear' in d) {
    preferences=null
    matchPage()
    main.querySelector('#personal').scrollIntoView()
  }
  if('reset' in d) {
    searched=false
    filters={...defaults}
    draft={...defaults}
    catalog()
    window.scrollTo(0,0)
  }
  if(d.fav) {
    const saved=favorites.has(d.fav)
    if(saved) favorites.delete(d.fav)
    else favorites.add(d.fav)
    localStorage.setItem('saved',JSON.stringify([...favorites]))
    if(page==='saved') catalog()
    else btn.outerHTML=favorite(tours.find(t=>t.id===d.fav))
    notify(saved?'Удалено из избранного':'Добавлено в избранное')
  }
  if(d.day) {
    selection.day=d.day
    main.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
    updateTotal()
  }
  if(d.add) {
    const input=main.querySelector('#people')
    input.value=Math.min(Number(input.max),Math.max(1,(Math.trunc(input.valueAsNumber)||0)+Number(d.add)))
    updateTotal()
  }
  if(btn.id==='book') checkout()
  if(d.cancel) cancel(d.cancel)
})
window.addEventListener('hashchange',render)
render()
