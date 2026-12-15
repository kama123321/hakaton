import { createContext, useContext, useEffect, useState } from 'react'
import { getState, type State } from './api'

interface Session extends State {
  page: string
  saved: Set<string>
  toggle: (id: string) => void
  refresh: (message?: string) => void
}

export const SessionContext = createContext<Session | null>(null)

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('Нет данных каталога')
  return session
}

function readSaved(): Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem('saved') ?? '[]')
    if (Array.isArray(ids)) return new Set(ids)
  } catch { /* Хранилище браузера может быть отключено. */ }
  return new Set()
}

export function useAppState() {
  const [hash, setHash] = useState(location.hash)
  const [revision, setRevision] = useState(0)
  const [snapshot, setSnapshot] = useState<{ hash: string, revision: number, result: State }>()
  const data = snapshot?.hash === hash && snapshot.revision === revision ? snapshot.result : null
  const [failed, setFailed] = useState(false)
  const [toast, setToast] = useState<{ message: string }>()
  const [saved, setSaved] = useState(readSaved)

  useEffect(() => {
    const navigate = () => setHash(location.hash)
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setFailed(false)
    getState(controller.signal).then(result => {
      if (!controller.signal.aborted) setSnapshot({ hash, revision, result })
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [hash, revision])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(undefined), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  function refresh(message?: string) {
    if (message) setToast({ message })
    setRevision(n => n + 1)
  }

  function toggle(id: string) {
    const next = new Set(saved)
    const removed = next.delete(id)
    if (!removed) next.add(id)
    setSaved(next)
    try {
      localStorage.setItem('saved', JSON.stringify([...next]))
      setToast({ message: removed ? 'Удалено из избранного' : 'Добавлено в избранное' })
    } catch {
      setToast({ message: 'Избранное доступно до обновления страницы.' })
    }
  }

  const [route, id, context] = hash.slice(1).split('/')
  const page = route || 'home'
  const session = data && { ...data, page, saved, toggle, refresh }
  return { session, data, page, id, context, failed, refresh, toast }
}
