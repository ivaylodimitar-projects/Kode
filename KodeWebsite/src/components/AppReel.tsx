import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import type { Clip } from '../data/projects'
import { LensBar } from '../glass/LensBar'

type AppReelProps = {
  name: string
  clips: Clip[]
  /** Links that belong next to the controls, such as the app stores. */
  actions: ReactNode
}

/**
 * An app, shown in use: its screen recordings stand side by side and play one
 * after another. Where they do not fit, the row is swiped instead, and the
 * phone in the middle is the one that plays.
 */
export function AppReel({ name, clips, actions }: AppReelProps) {
  const [current, setCurrent] = useState(0)
  // Nothing starts on its own for people who asked for less motion.
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(false)
  const rowRef = useRef<HTMLDivElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])

  const isSwiped = () => {
    const row = rowRef.current
    return Boolean(row && row.scrollWidth > row.clientWidth + 1)
  }

  // Only the current recording runs, and only while the reel is on screen.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return
      if (i === current && playing && inView) {
        video.play().catch((error: unknown) => {
          // The browser refused to start it (data saver, low power): show the reel as paused, so one press starts it.
          if (error instanceof DOMException && error.name === 'NotAllowedError') setPlaying(false)
        })
        return
      }
      video.pause()
      if (i !== current && video.currentTime > 0) video.currentTime = 0
    })
  }, [current, playing, inView])

  useEffect(() => {
    const row = rowRef.current
    if (!row || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .35 })
    observer.observe(row)
    return () => observer.disconnect()
  }, [])

  // A swiped row is led by its scroll position: the phone nearest the middle is current.
  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    let frame: number | null = null

    const update = () => {
      frame = null
      if (row.scrollWidth <= row.clientWidth + 1) return
      const bounds = row.getBoundingClientRect()
      const middle = bounds.left + bounds.width / 2
      let nearest = 0
      let distance = Infinity
      row.querySelectorAll<HTMLElement>('.reel-phone').forEach((phone, i) => {
        const rect = phone.getBoundingClientRect()
        const offset = Math.abs(rect.left + rect.width / 2 - middle)
        if (offset < distance) {
          nearest = i
          distance = offset
        }
      })
      setCurrent(nearest)
    }
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    row.addEventListener('scroll', schedule, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    observer?.observe(row)
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      observer?.disconnect()
      row.removeEventListener('scroll', schedule)
    }
  }, [])

  const pick = (index: number) => {
    setPlaying(true)
    const row = rowRef.current
    const phone = row?.querySelectorAll<HTMLElement>('.reel-phone')[index]
    if (!row || !phone || !isSwiped()) {
      setCurrent(index)
      return
    }
    // Bring the phone to the middle; the scroll position then makes it current.
    const bounds = row.getBoundingClientRect()
    const rect = phone.getBoundingClientRect()
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollTo({ left: row.scrollLeft + rect.left + rect.width / 2 - (bounds.left + bounds.width / 2), behavior: calm ? 'auto' : 'smooth' })
  }

  const onEnded = (index: number) => {
    // Side by side, the next recording takes over. A swiped phone repeats until the visitor moves on.
    const next = isSwiped() ? index : (index + 1) % clips.length
    if (next !== index) {
      setCurrent(next)
      return
    }
    const video = videos.current[index]
    if (!video) return
    video.currentTime = 0
    video.play().catch(() => {})
  }

  return (
    <>
      <div className="exhibit-bar">
        <div className="reel-controls">
          <LensBar target={String(current)} current={String(current)} className="reel-tabs">
            <div className="lensbar-items" role="group" aria-label={`Записи от ${name}`}>
              {clips.map((clip, i) => (
                <button key={clip.label} type="button" className="lensbar-item" data-key={i} aria-pressed={i === current} onClick={() => pick(i)}>
                  {clip.label}
                </button>
              ))}
            </div>
          </LensBar>
          <button
            type="button"
            className="reel-toggle glass"
            aria-label={playing ? 'Спрете записа' : 'Пуснете записа'}
            onClick={() => setPlaying(value => !value)}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
        </div>
        {actions}
      </div>
      <div ref={rowRef} className={`reel${playing ? ' is-running' : ''}`}>
        <ul className="reel-phones" aria-label={`Екрани от ${name}`}>
          {clips.map((clip, i) => (
            // The bar above does the same from the keyboard; pressing a phone is a shortcut for the pointer.
            <li
              key={clip.label}
              className={`reel-phone${i === current ? ' is-current' : ''}`}
              onClick={() => (i === current ? setPlaying(value => !value) : pick(i))}
            >
              {/* The still is an image of its own, so it loads only when the reel comes near; the recording covers it once it runs. */}
              <img src={clip.poster} alt="" width="600" height="1304" loading="lazy" decoding="async" />
              <video
                ref={(element) => { videos.current[i] = element }}
                src={clip.video}
                aria-label={clip.alt}
                width="600"
                height="1304"
                muted
                playsInline
                disableRemotePlayback
                preload="none"
                onEnded={() => onEnded(i)}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
