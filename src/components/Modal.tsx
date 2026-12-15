import { createPortal } from 'react-dom'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

interface Props {
  title: string
  close: () => void
  busy: boolean
  children: ReactNode
}

export function Modal({ title, close, busy, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector('input')?.focus()
    return () => dialog.close()
  }, [])
  return createPortal(<dialog ref={ref} aria-labelledby="modal-title" onCancel={event => {
    event.preventDefault()
    if (!busy) close()
  }}>
    <button type="button" className="close" aria-label="Закрыть" onClick={close} disabled={busy}>
      <Icon name="close"/>
    </button>
    <h2 id="modal-title">{title}</h2>
    {children}
  </dialog>, document.body)
}
