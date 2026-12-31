/*
  Refraction for the glass: every [data-lens] element gets an SVG displacement
  filter shaped like its own rounded outline, so the page behind it bends along
  the rim the way it would behind thick glass.

  Only Chromium draws SVG filters inside backdrop-filter. Every other browser
  keeps the frosted glass from glass.css, which is complete without this file.
*/

const SVG_NS = 'http://www.w3.org/2000/svg'

/** bezel: how far the curved rim reaches inward; depth: how far it bends the backdrop (both px). */
const PRESETS = {
  control: { bezel: 13, depth: 17 },
  sheet: { bezel: 30, depth: 40 },
  lens: { bezel: 15, depth: 24 },
  // Narrow glass that things pass behind: a gentle rim, so they stay whole on their way through.
  gate: { bezel: 16, depth: 13 },
} as const

type PresetName = keyof typeof PRESETS
type Entry = { filter: SVGFilterElement; image: SVGFEImageElement; displacement: SVGFEDisplacementMapElement; key: string }

function canRefract() {
  if (typeof ResizeObserver === 'undefined' || typeof CSS === 'undefined' || typeof window.matchMedia !== 'function') return false
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands
  return Boolean(brands?.some(({ brand }) => brand === 'Chromium'))
    && CSS.supports('backdrop-filter', 'url(#lens)')
    && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)').matches
}

function cornerRadius(element: HTMLElement, width: number, height: number) {
  const value = getComputedStyle(element).borderTopLeftRadius
  const radius = value.endsWith('%') ? parseFloat(value) / 100 * Math.min(width, height) : parseFloat(value)
  return Math.min(Number.isFinite(radius) ? radius : 0, width / 2, height / 2)
}

/**
 * Paints the displacement map of a rounded rectangle. Red moves the backdrop
 * horizontally and green vertically; mid-grey leaves it in place. Near the edge
 * the backdrop is pulled from further inside, steeply at the very rim.
 */
function paintMap(width: number, height: number, radius: number, bezel: number) {
  // Large surfaces are painted at half size; the map is smooth and scales cleanly.
  const scale = width * height > 60_000 ? .5 : 1
  const columns = Math.max(2, Math.round(width * scale))
  const rows = Math.max(2, Math.round(height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = columns
  canvas.height = rows
  const context = canvas.getContext('2d')
  if (!context) return null

  const pixels = context.createImageData(columns, rows)
  const halfWidth = width / 2
  const halfHeight = height / 2
  for (let row = 0; row < rows; row++) {
    const y = (row + .5) / rows * height - halfHeight
    for (let column = 0; column < columns; column++) {
      const x = (column + .5) / columns * width - halfWidth
      // Signed distance to the rounded outline and the direction straight out of it.
      const cornerX = Math.abs(x) - (halfWidth - radius)
      const cornerY = Math.abs(y) - (halfHeight - radius)
      let distance: number
      let normalX = 0
      let normalY = 0
      if (cornerX > 0 && cornerY > 0) {
        const length = Math.hypot(cornerX, cornerY)
        distance = length - radius
        normalX = cornerX / length * Math.sign(x)
        normalY = cornerY / length * Math.sign(y)
      } else if (cornerX > cornerY) {
        distance = cornerX - radius
        normalX = Math.sign(x)
      } else {
        distance = cornerY - radius
        normalY = Math.sign(y)
      }

      let bend = 0
      if (distance <= 0 && distance > -bezel) {
        const rim = 1 + distance / bezel // 1 at the edge, 0 where the glass turns flat
        bend = 1 - Math.sqrt(1 - rim * rim)
      }
      const index = (row * columns + column) * 4
      pixels.data[index] = Math.round(128 - 127 * normalX * bend)
      pixels.data[index + 1] = Math.round(128 - 127 * normalY * bend)
      pixels.data[index + 2] = 128
      pixels.data[index + 3] = 255
    }
  }
  context.putImageData(pixels, 0, 0)
  return canvas.toDataURL('image/png')
}

/** Turns on refraction for every [data-lens] element inside root. Returns the cleanup. */
export function mountLiquidGlass(root: HTMLElement) {
  if (!canRefract()) return () => {}

  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('focusable', 'false')
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
  const defs = document.createElementNS(SVG_NS, 'defs')
  svg.append(defs)
  document.body.append(svg)

  // Tells the stylesheet that sheets can be built with a clear, bending rim.
  root.setAttribute('data-refract', '')

  const entries = new Map<HTMLElement, Entry>()
  const waiting = new Set<HTMLElement>()
  let frame: number | null = null
  let nextId = 0

  const update = (element: HTMLElement) => {
    const width = element.offsetWidth
    const height = element.offsetHeight
    if (width < 12 || height < 12) return
    const preset = PRESETS[(element.dataset.lens as PresetName) || 'control'] ?? PRESETS.control
    const radius = cornerRadius(element, width, height)
    const bezel = Math.min(preset.bezel, Math.min(width, height) / 2)
    const depth = preset.depth * (bezel / preset.bezel)
    const key = `${width}x${height}r${Math.round(radius)}b${bezel}`

    let entry = entries.get(element)
    if (entry?.key === key) return
    const map = paintMap(width, height, radius, bezel)
    if (!map) return

    if (!entry) {
      const filter = document.createElementNS(SVG_NS, 'filter')
      filter.id = `kode-lens-${++nextId}`
      filter.setAttribute('x', '0')
      filter.setAttribute('y', '0')
      filter.setAttribute('width', '100%')
      filter.setAttribute('height', '100%')
      // The map is plain numbers, not colour: it must not be gamma-converted.
      filter.setAttribute('color-interpolation-filters', 'sRGB')
      // The map is stretched over the whole element, whatever size it was painted at.
      const image = document.createElementNS(SVG_NS, 'feImage')
      image.setAttribute('x', '0')
      image.setAttribute('y', '0')
      image.setAttribute('preserveAspectRatio', 'none')
      image.setAttribute('result', 'map')
      const displacement = document.createElementNS(SVG_NS, 'feDisplacementMap')
      displacement.setAttribute('in', 'SourceGraphic')
      displacement.setAttribute('in2', 'map')
      displacement.setAttribute('xChannelSelector', 'R')
      displacement.setAttribute('yChannelSelector', 'G')
      filter.append(image, displacement)
      defs.append(filter)
      entry = { filter, image, displacement, key }
      entries.set(element, entry)
      element.style.setProperty('--lens', `url(#${filter.id})`)
    }
    entry.key = key
    // In pixels, never in percent: a percentage here is measured against the <svg> that
    // holds the filters, which has no size. The map is then not drawn at all, and the
    // whole backdrop slides sideways by `depth` instead of bending at the rim.
    entry.image.setAttribute('width', String(width))
    entry.image.setAttribute('height', String(height))
    entry.image.setAttribute('href', map)
    entry.displacement.setAttribute('scale', String(depth * 2))
  }

  const flush = () => {
    frame = null
    waiting.forEach(update)
    waiting.clear()
  }
  const observer = new ResizeObserver(records => {
    records.forEach(record => waiting.add(record.target as HTMLElement))
    if (frame === null) frame = window.requestAnimationFrame(flush)
  })
  root.querySelectorAll<HTMLElement>('[data-lens]').forEach((element) => {
    // Most glass that lies on a pane has no backdrop filter of its own (see glass.css), so it needs no map.
    if (getComputedStyle(element).backdropFilter === 'none') return
    observer.observe(element)
  })

  return () => {
    observer.disconnect()
    if (frame !== null) window.cancelAnimationFrame(frame)
    entries.forEach((_, element) => element.style.removeProperty('--lens'))
    entries.clear()
    svg.remove()
    root.removeAttribute('data-refract')
  }
}

/** Lets the rim of [data-glint] glass catch the pointer. Returns the cleanup. */
export function mountGlint(root: HTMLElement) {
  if (typeof window.matchMedia !== 'function' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  let frame: number | null = null
  let last: PointerEvent | null = null

  const apply = () => {
    frame = null
    const target = last?.target
    if (!last || !(target instanceof Element)) return
    // A button and the pane it lies on both catch the light. Read every rim first, then write.
    const lit: { glass: HTMLElement; x: number; y: number }[] = []
    for (let glass = target.closest<HTMLElement>('[data-glint]'); glass; glass = glass.parentElement?.closest<HTMLElement>('[data-glint]') ?? null) {
      const rect = glass.getBoundingClientRect()
      lit.push({ glass, x: Math.round(last.clientX - rect.left), y: Math.round(last.clientY - rect.top) })
    }
    lit.forEach(({ glass, x, y }) => {
      glass.style.setProperty('--gx', `${x}px`)
      glass.style.setProperty('--gy', `${y}px`)
    })
  }
  const onMove = (event: PointerEvent) => {
    last = event
    if (frame === null) frame = window.requestAnimationFrame(apply)
  }
  root.addEventListener('pointermove', onMove, { passive: true })
  return () => {
    root.removeEventListener('pointermove', onMove)
    if (frame !== null) window.cancelAnimationFrame(frame)
  }
}
