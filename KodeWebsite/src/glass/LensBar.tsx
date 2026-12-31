import { useEffect, useLayoutEffect, useRef } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'

type LensBarProps = {
  /** `data-key` of the item the droplet rests on; null puts it away. */
  target: string | null
  /** The item to keep in view when the bar is wider than its space. */
  current?: string | null
  children: ReactNode
} & HTMLAttributes<HTMLDivElement>

/**
 * A glass bar of choices. A clear droplet rests on one of them and slides,
 * stretching as it goes, to the next. Children are a `.lensbar-items` element
 * holding `.lensbar-item`s, each with a `data-key`.
 */
export function LensBar({ target, current = null, className, children, ...rest }: LensBarProps) {
  const barRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const bar = barRef.current
    const lens = bar?.querySelector<HTMLElement>('.lensbar-lens')
    const glass = lens?.firstElementChild
    if (!bar || !lens || !glass) return
    const lively = typeof glass.animate === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let leaving: Animation | null = null
    let placed = ''

    const place = (animate: boolean) => {
      const item = target === null ? null : bar.querySelector<HTMLElement>(`[data-key="${target}"]`)
      if (!item) {
        if (leaving || bar.dataset.lensOn !== 'true') return
        if (!animate || !lively) {
          bar.dataset.lensOn = 'false'
          return
        }
        // The droplet draws back into the bar before it goes.
        const exit = glass.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.82)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' })
        exit.onfinish = () => {
          bar.dataset.lensOn = 'false'
          exit.cancel()
          leaving = null
        }
        leaving = exit
        return
      }
      const spot = `${item.offsetLeft}/${item.offsetWidth}`
      // A resize that moved nothing must not cut short a droplet that is still travelling.
      if (!animate && spot === placed) return
      placed = spot
      const appearing = bar.dataset.lensOn !== 'true'
      // A droplet that appears starts in place; one that is already out travels there.
      if (appearing || !animate) lens.style.transition = 'none'
      bar.style.setProperty('--lens-x', `${item.offsetLeft}px`)
      bar.style.setProperty('--lens-w', `${item.offsetWidth}px`)
      if (appearing || !animate) {
        void lens.offsetWidth
        lens.style.transition = ''
      }
      bar.dataset.lensOn = 'true'
      if (!animate || !lively) return
      glass.animate(
        appearing
          ? [{ transform: 'scale(.72)' }, { transform: 'scale(1)' }]
          : [{ transform: 'scale(1)' }, { transform: 'scale(1.1, .86)', offset: .3 }, { transform: 'scale(1)' }],
        { duration: appearing ? 320 : 520, easing: 'cubic-bezier(.3, .7, .3, 1)' },
      )
    }

    place(true)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => place(false))
    observer?.observe(bar)
    return () => {
      observer?.disconnect()
      // A droplet called back while it was leaving simply stays out.
      leaving?.cancel()
    }
  }, [target])

  // On narrow screens the bar scrolls sideways; it follows the current item, or returns
  // to its start when there is none, without moving the page.
  useEffect(() => {
    const track = barRef.current?.querySelector<HTMLElement>('.lensbar-track')
    if (!track || track.scrollWidth <= track.clientWidth) return
    const item = current === null ? null : track.querySelector<HTMLElement>(`[data-key="${current}"]`)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: item ? item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2 : 0, behavior: calm ? 'auto' : 'smooth' })
  }, [current])

  return (
    <div ref={barRef} className={`lensbar${className ? ` ${className}` : ''}`} {...rest}>
      <span className="lensbar-plate glass" data-lens="control" aria-hidden="true" />
      <div className="lensbar-track">
        <span className="lensbar-lens" aria-hidden="true"><span className="glass glass--lens" data-lens="lens" /></span>
        {children}
      </div>
    </div>
  )
}
