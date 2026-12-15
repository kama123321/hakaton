import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore } from './store.js'
import { available, recommend, monthly } from './src/catalog/selection.ts'

const store=openStore(':memory:')
const {tours}=store.state('test')
store.close()

test('Три региона, в каждом есть туры и ремёсла',()=>{
  for(const region of ['Дагестан','Ингушетия','Кабардино-Балкария']){
    const matches=tours.filter(t=>available(t,{region}))
    assert.equal(matches.filter(t=>t.kind==='tour').length,2)
    assert.equal(matches.filter(t=>t.kind==='craft').length,2)
  }
  const clay=tours.find(t=>t.id==='pottery')
  const [day,full]=Object.keys(clay.dates)
  assert(available(clay,{day,people:8}))
  assert(!available(clay,{day,people:9}))
  assert(!available(clay,{day:full,people:1}))
})
test('Подборка учитывает ограничения и ранжирует по числу совпадений',()=>{
  const interests=['Орнаменты','Глина']
  const choices=recommend(tours,{interests,budget:1800,hours:2})
  assert.deepEqual(choices.map(t=>t.id),['pottery','stitch'])
  assert.deepEqual(choices[0].matches,['Глина','Орнаменты'])
  assert.deepEqual(recommend(tours,{interests,region:'Дагестан',budget:1700}),[])
  const mixed=recommend(tours,{interests:['Орнаменты'],region:'Ингушетия'})
  assert(mixed.some(t=>t.kind==='tour') && mixed.some(t=>t.kind==='craft'))
  assert.deepEqual(recommend(tours,{interests:[],hours:1}),[])
})
test('Топ месяца пропускает предложения без мест и не дублирует карточки',()=>{
  const top=monthly(tours)
  assert.equal(new Set(top.map(t=>t.region)).size,3)
  const rest=monthly(tours.map(t=>t.id===top[0].id?{...t,dates:{}}:t))
  assert(!rest.some(t=>t.id===top[0].id))
  assert.equal(new Set(rest.map(t=>t.id)).size,3)
  assert.deepEqual(monthly([]),[])
})
