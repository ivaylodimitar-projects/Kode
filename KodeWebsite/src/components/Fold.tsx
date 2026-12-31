import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import './Fold.css'

type FoldProps = {
  open: boolean
  id: string
  labelledBy: string
  children: ReactNode
}

/** A panel that opens and closes in height. Closed, it is out of reach of keyboard and screen readers. */
export function Fold({ open, id, labelledBy, children }: FoldProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!open && panelRef.current?.contains(document.activeElement)) {
      document.getElementById(labelledBy)?.focus({ preventScroll: true })
    }
  }, [open, labelledBy])

  return (
    <div
      ref={panelRef}
      id={id}
      className={`fold${open ? ' is-open' : ''}`}
      role="region"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="fold-content">{children}</div>
    </div>
  )
}
