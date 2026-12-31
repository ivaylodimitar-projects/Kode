import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { FileText, Images, Pause, Play, Send } from 'lucide-react'
import type { Flow, FlowStep, Project } from '../data/projects'
import './AutomationFlow.css'

const stepIcon: Record<FlowStep['id'], typeof FileText> = { data: FileText, photos: Images, publish: Send }

// How long a car takes to cross each lane, and where along it the lane's first car
// stands when the simulation is still. The lanes differ, so the picture never repeats.
const pace = [
  { seconds: 17, lead: .12 },
  { seconds: 20, lead: .235 },
  { seconds: 18.5, lead: .04 },
]

type AutomationFlowProps = {
  flow: Flow
  clients: NonNullable<Project['clients']>
  /** What belongs at the end of the row under the simulation. */
  actions: ReactNode
}

/**
 * The automation at work, as a simulation: example cars leave each dealer's
 * stock and pass three stations of glass. All movement is in the stylesheet;
 * this component only says whether it runs.
 */
export function AutomationFlow({ flow, clients, actions }: AutomationFlowProps) {
  // Nothing starts on its own for people who asked for less motion.
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')
  const stageRef = useRef<HTMLDivElement>(null)

  // Out of sight it stands still, and costs nothing.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .15 })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flow" data-run={playing && inView}>
      {/* One picture to assistive technology: the lanes and stations are described in its label. */}
      <div ref={stageRef} className="flow-stage" role="img" aria-label={flow.alt}>
        <span className="flow-origin">{flow.origin}</span>
        <div className="flow-lanes">
          {flow.lanes.map((lane, laneIndex) => {
            const client = clients.find(item => item.id === lane.client)
            const { seconds, lead } = pace[laneIndex % pace.length]
            return (
              <div key={lane.client} className="flow-lane" style={{ '--dur': `${seconds}s` } as CSSProperties}>
                <span className={`flow-head client client--${lane.client}`}>
                  {client && <img src={client.logo} alt="" width="160" height="160" loading="lazy" decoding="async" />}
                  <span>{client?.name ?? lane.client}</span>
                </span>
                <span className="flow-track">
                  {lane.items.map((item, index) => (
                    <span key={item} className="flow-token" style={{ '--at': ((lead + index / lane.items.length) % 1).toFixed(3) } as CSSProperties}>
                      <span className="flow-token-body">
                        <i className="flow-skin flow-skin--raw" />
                        <i className="flow-skin flow-skin--glass" />
                        <i className="flow-skin flow-skin--done" />
                        {item}
                        <span className="flow-marks">
                          {flow.steps.map((step) => {
                            const Icon = stepIcon[step.id]
                            return <Icon key={step.id} />
                          })}
                        </span>
                      </span>
                    </span>
                  ))}
                </span>
              </div>
            )
          })}
        </div>
        <div className="flow-gates">
          {flow.steps.map((step) => {
            const Icon = stepIcon[step.id]
            return (
              <span key={step.id} className="flow-gate glass" data-lens="gate">
                <Icon />
                <span className="flow-gate-label">{step.label}</span>
              </span>
            )
          })}
        </div>
      </div>
      <div className="flow-foot">
        <button
          type="button"
          className="reel-toggle glass"
          aria-label={playing ? 'Спрете симулацията' : 'Пуснете симулацията'}
          onClick={() => setPlaying(value => !value)}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <p className="flow-caption">{flow.caption}</p>
        {actions}
      </div>
    </div>
  )
}
