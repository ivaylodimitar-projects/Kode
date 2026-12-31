import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { mountGlint, mountLiquidGlass } from './liquidGlass'

/** Refraction and pointer light for all glass inside the page root. */
export function useLiquidGlass(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const unmountLens = mountLiquidGlass(root)
    const unmountGlint = mountGlint(root)
    return () => {
      unmountLens()
      unmountGlint()
    }
  }, [rootRef])
}

/**
 * Glass that floats over the page takes the tone of what lies beneath it:
 * every [data-adaptive] element reads the [data-tone-zone]s under its centre
 * and its edges.
 */
export function useAdaptiveTone(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const floating = [...root.querySelectorAll<HTMLElement>('[data-adaptive]')]
    const zones = [...root.querySelectorAll<HTMLElement>('[data-tone-zone]')]
    let frame: number | null = null

    const update = () => {
      frame = null
      // Read all geometry first, then write.
      const areas = zones.map(zone => ({ tone: zone.dataset.toneZone ?? 'light', rect: zone.getBoundingClientRect() }))
      const toneAt = (x: number, y: number) => {
        let tone = 'light'
        // Later zones are nested deeper, so the last match is the closest surface.
        for (const area of areas) {
          if (x >= area.rect.left && x <= area.rect.right && y >= area.rect.top && y <= area.rect.bottom) tone = area.tone
        }
        return tone
      }
      const tones = floating.map((element) => {
        const rect = element.getBoundingClientRect()
        if (!rect.width || !rect.height) return null
        const x = rect.left + rect.width / 2
        const y = rect.top + rect.height / 2
        // Light glass reads on any backdrop, dark glass only on a dark one:
        // a single light surface under the element is enough to make it light.
        const points = [[x, y], [rect.left + 1, y], [rect.right - 1, y], [x, rect.top + 1], [x, rect.bottom - 1]]
        return points.some(([px, py]) => toneAt(px, py) === 'light') ? 'light' : 'dark'
      })
      floating.forEach((element, index) => {
        const tone = tones[index]
        if (tone && element.dataset.tone !== tone) element.dataset.tone = tone
      })
    }
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    observer?.observe(root)
    update()

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      floating.forEach(element => element.removeAttribute('data-tone'))
    }
  }, [rootRef])
}

/**
 * Follows which exhibit crosses the middle of the viewport.
 * `select` marks the one the visitor asked for, so the dock answers at once
 * and exhibits standing side by side can each be chosen.
 */
export function useActiveExhibit(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)
  const chosen = useRef<{ id: string; reached: boolean; until: number } | null>(null)

  const select = useCallback((id: string) => {
    chosen.current = { id, reached: false, until: performance.now() + 1600 }
    setActive(id)
  }, [])

  useEffect(() => {
    const exhibits = ids.map(id => ({ id, element: document.getElementById(`work-${id}`) }))
    let frame: number | null = null

    const update = () => {
      frame = null
      const line = window.innerHeight / 2
      const crossing = exhibits.flatMap(({ id, element }) => {
        if (!element) return []
        const rect = element.getBoundingClientRect()
        return rect.top <= line && rect.bottom >= line ? [{ id, rect }] : []
      })

      const choice = chosen.current
      if (choice) {
        const there = crossing.some(exhibit => exhibit.id === choice.id)
        if (there) choice.reached = true
        // Keep the visitor's choice while the page travels to it and while it stays in view.
        if (there || (!choice.reached && performance.now() < choice.until)) {
          setActive(choice.id)
          return
        }
        chosen.current = null
      }

      if (!crossing.length) {
        setActive(null)
        return
      }
      // Exhibits on the same row share the line; each gets its share of the scroll.
      const first = crossing[0].rect
      const progress = (line - first.top) / Math.max(1, first.height)
      setActive(crossing[Math.min(crossing.length - 1, Math.floor(progress * crossing.length))].id)
    }
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    schedule()
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return { active, select }
}
