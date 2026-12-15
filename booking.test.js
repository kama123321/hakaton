import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { openStore } from './store.js'
import { application } from './server.js'

function example(tour) {
  return {tour:tour.id,day:Object.keys(tour.dates)[0],name:'Алина',phone:'+7 000 000-00-00',people:2,requestId:randomUUID()}
}
test('Два места, повтор запроса, перезапуск, отмена и разграничение истории', t=>{
  const dir=mkdtempSync(join(tmpdir(),'kavkaz-'))
  const file=join(dir,'test.sqlite')
  let db=openStore(file)
  t.after(()=>{db.close();rmSync(dir,{recursive:true})})
  const first=()=>db.state('one').tours[0]
  const before=first()
  const input=example(before)
  const code=db.book('one',{...input,total:1})
  assert.equal(db.book('one',input),code)
  db.close()
  db=openStore(file)
  const {bookings}=db.state('one')
  assert.equal(bookings.length,1)
  assert.equal(bookings[0].total,before.price*2)
  assert.equal(bookings[0].code,code)
  assert.deepEqual(first().dates,{...before.dates,[input.day]:before.dates[input.day]-2})
  assert.deepEqual(db.state('two').bookings,[])
  assert.throws(()=>db.cancel('two',code))
  db.cancel('one',code)
  assert.throws(()=>db.cancel('one',code))
  assert.deepEqual(first().dates,before.dates)
  assert.equal(db.state('one').bookings[0].cancelled,1)
})
test('Невалидная заявка не меняет остаток', t=>{
  const db=openStore(':memory:')
  t.after(()=>db.close())
  const initial=db.state('one')
  const tour=initial.tours[0]
  const input=example(tour)
  for(const change of [{name:''},{name:'  '},{phone:''},{phone:'1234'},{people:0},{people:-1},{people:1.5},
    {people:'2'},{people:tour.dates[input.day]+1},{day:'2000-01-01'},{day:Object.keys(tour.dates)[1]},{tour:'other'}])
    assert.throws(()=>db.book('one',{...input,...change}))
  assert.deepEqual(db.state('one'),initial)
})
test('Два одновременных запроса на последние места через HTTP',async t=>{
  const server=application(':memory:')
  t.after(()=>server.close())
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port
  const get=async()=>fetch(url+'/api/state')
  const replies=await Promise.all([get(),get()])
  const tour=(await replies[0].json()).tours[0]
  const post=async r=>{
    const input=example(tour)
    input.people=tour.dates[input.day]
    const res=await fetch(url+'/api/book',{method:'POST',headers:{'Content-Type':'application/json',
      cookie:r.headers.get('set-cookie').split(';')[0]},body:JSON.stringify(input)})
    return res.status
  }
  assert.deepEqual((await Promise.all(replies.map(post))).sort(),[200,409])
  assert.equal((await (await get()).json()).tours[0].dates[example(tour).day],0)
  assert.equal((await fetch(url+'/data/local.sqlite')).status,404)
})

test('Мастер-класс и тур используют общий API, но не делят места', async t=>{
  const server=application(':memory:')
  t.after(()=>server.close())
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port+'/api/'
  const first=await fetch(url+'state')
  const cookie=first.headers.get('set-cookie').split(';')[0]
  const read=async()=> (await fetch(url+'state',{headers:{cookie}})).json()
  const send=(path,input)=>fetch(url+path,{method:'POST',headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify(input)})
  const {tours}=await first.json()
  const craft=tours.find(x=>x.id==='pottery')
  const input=example(craft)
  const {code}=await (await send('book',input)).json()
  assert.match(code,/^KR-[0-9A-F]{10}$/)
  assert.deepEqual(await (await send('book',input)).json(),{code})
  const result=await read()
  assert.equal(result.bookings.length,1)
  assert.equal(result.bookings[0].total,3600)
  assert.equal(result.tours.find(x=>x.id===craft.id).dates[input.day],6)
  assert.deepEqual(result.tours.filter(x=>x.id!==craft.id),tours.filter(x=>x.id!==craft.id))
  assert.deepEqual(await (await send('cancel',{code})).json(),{ok:true})
  assert.equal((await send('cancel',{code})).status,409)
  assert.deepEqual((await read()).tours,tours)
})
