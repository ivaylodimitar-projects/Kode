import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import type { Clip, Flow, Project, ProjectId, View } from '../data/projects'
import { LensBar } from '../glass/LensBar'
import { Sheet } from '../glass/Sheet'
import { useActiveExhibit } from '../glass/useGlass'
import { AppReel } from './AppReel'
import { AutomationFlow } from './AutomationFlow'
import './Showcase.css'

const exhibitIds = projects.map(project => project.id)
// Websites alternate sides, so the screens do not stack up in one column down the page.
const flipped = new Set(projects.filter(project => project.views).filter((_, index) => index % 2 === 1).map(project => project.id))

const newTab = <span className="sr-only"> (отваря се в нов раздел)</span>

/** Where an exhibit leads: its stores, its live site or, when it has neither, the contact form. */
function ExhibitLink({ project }: { project: Project }) {
  if (project.links) {
    return (
      <div className="exhibit-links">
        {project.links.map(link => (
          <a key={link.href} className="btn glass" data-glint href={link.href} target="_blank" rel="noreferrer">
            <span className="sr-only">{project.name} в </span>{link.label}<ArrowUpRight aria-hidden="true" />{newTab}
          </a>
        ))}
      </div>
    )
  }
  return project.url ? (
    <a className="btn glass" data-glint href={project.url} target="_blank" rel="noreferrer">
      Отворете {project.domain ?? project.name}<ArrowUpRight aria-hidden="true" />{newTab}
    </a>
  ) : (
    <a className="btn glass" data-glint href="#contact">Обсъдете подобен проект</a>
  )
}

/**
 * The light a case throws on the wall behind it: its own screen, far out of focus.
 * A dark screen throws none, so the glass in front of it stays clear and neutral.
 */
function Glow({ views, index }: { views: View[]; index: number }) {
  return (
    <div className="exhibit-glow" aria-hidden="true">
      {views.map((view, i) => view.tone === 'light' && (
        <img key={view.thumb} className={i === index ? 'is-on' : undefined} src={view.thumb} alt="" loading="lazy" decoding="async" />
      ))}
    </div>
  )
}

function Title({ project }: { project: Project }) {
  return (
    <>
      <h3 id={`work-title-${project.id}`}>
        {project.icon && <img src={project.icon} alt="" width="384" height="384" loading="lazy" decoding="async" />}
        {project.name}
      </h3>
      <p className="case-category">{project.category}</p>
    </>
  )
}

/**
 * A website in its case: what it is on one side, the real screens on the other.
 * Its features are the tabs.
 */
function SiteCase({ project, views, priority }: { project: Project; views: View[]; priority: boolean }) {
  const [index, setIndex] = useState(0)
  // Only screens that were asked for are downloaded.
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]))
  const id = useId()
  const view = views[index]
  const tabbed = views.length > 1
  const everyOnPhone = views.every(item => item.mobile)

  const load = (next: number) => setSeen(previous => (previous.has(next) ? previous : new Set(previous).add(next)))
  const show = (next: number) => {
    load(next)
    setIndex(next)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? views.length - 1 : step ? (index + step + views.length) % views.length : null
    if (next === null) return
    event.preventDefault()
    show(next)
    event.currentTarget.querySelector<HTMLElement>(`[data-key="${next}"]`)?.focus()
  }

  return (
    <>
      <Glow views={views} index={index} />
      <Sheet className={`case case--site${flipped.has(project.id) ? ' case--flip' : ''}`} data-glint>
        <header className="case-info">
          <Title project={project} />
          <p className="case-headline">{project.headline}</p>
          <p className="case-text">{project.description}</p>
          <div className="case-actions"><ExhibitLink project={project} /></div>
        </header>
        <div className="case-stage">
          {tabbed && (
            <LensBar target={String(index)} current={String(index)} className="view-tabs">
              <div className="lensbar-items" role="tablist" aria-label={`Екрани от ${project.name}`} onKeyDown={onKeyDown}>
                {views.map((item, i) => (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${i}`}
                    className="lensbar-item"
                    data-key={i}
                    aria-selected={i === index}
                    aria-controls={`${id}-panel`}
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => show(i)}
                    onPointerEnter={() => load(i)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </LensBar>
          )}
          <div className="screen-wrap">
            <div
              className={`screen${everyOnPhone ? ' screen--phone-ready' : ''}`}
              id={`${id}-panel`}
              role={tabbed ? 'tabpanel' : undefined}
              aria-labelledby={tabbed ? `${id}-tab-${index}` : undefined}
            >
              {views.map((item, i) => seen.has(i) && (
                <picture key={item.label} className={i === index ? 'is-active' : undefined}>
                  {everyOnPhone && <source media="(max-width: 760px)" srcSet={item.mobile} />}
                  <img
                    src={item.desktop}
                    alt={i === index ? item.alt : ''}
                    width="1440"
                    height="900"
                    loading={priority && i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </picture>
              ))}
            </div>
            {views.some(item => item.mobile) && (
              <div className={`screen-phone${view.mobile ? '' : ' is-away'}`} aria-hidden="true">
                {views.map((item, i) => item.mobile && seen.has(i) && (
                  <img key={item.label} className={i === index ? 'is-active' : undefined} src={item.mobile} alt="" width="390" height="844" loading="lazy" decoding="async" />
                ))}
              </div>
            )}
          </div>
        </div>
      </Sheet>
    </>
  )
}

/** The app in its case: its recordings side by side, one playing at a time. */
function AppCase({ project, clips }: { project: Project; clips: Clip[] }) {
  return (
    <Sheet className="case case--app" data-glint>
      <header className="case-top">
        <div>
          <Title project={project} />
          <p className="case-headline">{project.headline}</p>
        </div>
        <p className="case-text">{project.description}</p>
      </header>
      <AppReel name={project.name} clips={clips} actions={<ExhibitLink project={project} />} />
    </Sheet>
  )
}

/**
 * A process with nothing public to capture is shown at work instead: as a
 * simulation, which says under it that it is one.
 */
function FlowCase({ project, flow }: { project: Project; flow: Flow }) {
  return (
    <Sheet className="case case--flow" data-glint>
      <header className="case-top">
        <div>
          <Title project={project} />
          <p className="case-headline">{project.headline}</p>
        </div>
        <p className="case-text">{project.description}</p>
      </header>
      <AutomationFlow flow={flow} clients={project.clients ?? []} actions={<ExhibitLink project={project} />} />
    </Sheet>
  )
}

/** Work without public screens is described in words, not in invented pictures. */
function NoteCase({ project }: { project: Project }) {
  return (
    <Sheet className="case case--note" data-glint>
      <header className="case-info">
        <Title project={project} />
        <p className="case-headline">{project.headline}</p>
        <p className="case-text">{project.description}</p>
      </header>
      {project.features && (
        <ul className="exhibit-features" aria-label={`Функционалности на ${project.name}`}>
          {project.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
      )}
      <div className="case-actions"><ExhibitLink project={project} /></div>
    </Sheet>
  )
}

function Exhibit({ project, first }: { project: Project; first: boolean }) {
  const kind = project.views ? 'site' : project.clips ? 'app' : project.flow ? 'flow' : 'note'
  return (
    <article id={`work-${project.id}`} className={`exhibit exhibit--${kind}`} tabIndex={-1} aria-labelledby={`work-title-${project.id}`}>
      {project.views && <SiteCase project={project} views={project.views} priority={first} />}
      {project.clips && <AppCase project={project} clips={project.clips} />}
      {kind === 'flow' && project.flow && <FlowCase project={project} flow={project.flow} />}
      {kind === 'note' && <NoteCase project={project} />}
    </article>
  )
}

/**
 * The floating bar that carries every project. The droplet rests on the one
 * in view and slides to whichever the visitor points at.
 */
function Dock() {
  const { active, select } = useActiveExhibit(exhibitIds)
  const [pointed, setPointed] = useState<ProjectId | null>(null)
  // Once, as the page opens, the droplet runs along every name: this is what the bar holds.
  const [introduced, setIntroduced] = useState<ProjectId | null>(null)
  const dockRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Only where every name is in sight: on a narrow screen the droplet would run out of the bar.
    const track = dockRef.current?.querySelector<HTMLElement>('.lensbar-track')
    if (!track || track.scrollWidth > track.clientWidth + 1) return
    const start = 1300
    const step = 170
    const timers = exhibitIds.map((id, index) => window.setTimeout(() => setIntroduced(id), start + index * step))
    timers.push(window.setTimeout(() => setIntroduced(null), start + exhibitIds.length * step + 260))
    return () => timers.forEach(timer => window.clearTimeout(timer))
  }, [])

  return (
    <nav ref={dockRef} className="dock" aria-label="Бърз преход между проектите">
      <LensBar target={pointed ?? introduced ?? active} current={active} className="dock-bar" data-adaptive>
        <ul className="lensbar-items">
          {projects.map(project => (
            <li key={project.id}>
              <a
                href={`#work-${project.id}`}
                className="lensbar-item"
                data-key={project.id}
                aria-current={active === project.id ? 'true' : undefined}
                onClick={() => {
                  select(project.id)
                  document.getElementById(`work-${project.id}`)?.focus({ preventScroll: true })
                }}
                onPointerEnter={() => setPointed(project.id)}
                onPointerLeave={() => setPointed(null)}
                onFocus={() => setPointed(project.id)}
                onBlur={() => setPointed(null)}
              >
                {project.name}
              </a>
            </li>
          ))}
        </ul>
      </LensBar>
    </nav>
  )
}

/** `lead` is what the page opens on; it shares the dock with the exhibits that follow it. */
export function Showcase({ lead }: { lead: ReactNode }) {
  return (
    <>
      {/* The dock travels with the opening and the exhibits, and stays behind when they end. */}
      <div className="gallery">
        {lead}
        <section id="clients" className="showcase" tabIndex={-1} aria-labelledby="clients-title">
          <div className="shell">
            <div className="showcase-head">
              <h2 id="clients-title">Нашите проекти.</h2>
              <p>Екраните са истински — заснети от живите сайтове и от приложението, не нарисувани макети.</p>
            </div>
            <div className="exhibits">
              {projects.map((project, index) => <Exhibit key={project.id} project={project} first={index === 0} />)}
            </div>
          </div>
        </section>
        <Dock />
      </div>
      <div className="shell">
        <Sheet className="showcase-next" data-glint>
          <p>Вашият проект може да е следващият.</p>
          <a className="btn glass glass--brand" href="#contact">Нека го обсъдим</a>
        </Sheet>
      </div>
    </>
  )
}
