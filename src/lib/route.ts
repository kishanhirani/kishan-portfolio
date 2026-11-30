export type RouteColor = 'cobalt' | 'aqua' | 'magenta' | 'tangerine' | 'green' | 'yellow' | 'ink' | 'white'

export interface RouteSection {
  id: string
  top: number
  color: RouteColor
  casing: boolean
}

export interface RouteInput {
  width: number
  height: number
  rx: number
  off: number
  lw: number
  casing: number
  stationTop: number
  start: { x: number; y: number }
  end: { x: number; y: number }
  heroBottom: number
  sections: RouteSection[]
}

export interface RoutePoint {
  y: number
  x: number
  len: number
}

export interface RouteStop {
  y: number
  color: RouteColor
  casing: boolean
}

export interface RouteStation {
  id: string
  x: number
  y: number
  color: RouteColor
}

export interface RouteGeometry {
  d: string
  total: number
  introLen: number
  lineWidth: number
  casingWidth: number
  width: number
  height: number
  stops: RouteStop[]
  stations: RouteStation[]
  points: RoutePoint[]
  yStart: number
  yEnd: number
}

const START_RADIUS = 44
const END_RADIUS = 40
const JOG_RISE = 12
const JOG_RUN = 24
const ARC_STEPS = 6

function round(value: number): number {
  return Math.round(value * 100) / 100
}

export function sectionX(index: number, rx: number, off: number): number {
  const shifted = index % 2 === 0
  return shifted ? rx + off : rx
}

export function buildRoute(input: RouteInput): RouteGeometry {
  const { rx, off, lw, casing, start, end, heroBottom, sections } = input
  if (sections.length === 0) throw new Error('route needs at least one section')

  const startRadius = Math.min(START_RADIUS, Math.max(0, start.x - rx), Math.max(0, heroBottom - start.y))
  const endRadius = Math.min(END_RADIUS, Math.max(0, end.x - rx))
  const points: RoutePoint[] = []
  const parts: string[] = [`M${round(start.x)} ${round(start.y)}`]

  let len = 0
  let x = start.x
  let y = start.y

  const lineTo = (nx: number, ny: number) => {
    len += Math.hypot(nx - x, ny - y)
    x = nx
    y = ny
    points.push({ y: round(y), x: round(x), len: round(len) })
  }

  parts.push(`H${round(rx + startRadius)}`)
  len += start.x - (rx + startRadius)
  x = rx + startRadius
  if (startRadius > 0) {
    parts.push(`A${round(startRadius)} ${round(startRadius)} 0 0 0 ${round(rx)} ${round(start.y + startRadius)}`)
    len += (Math.PI / 2) * startRadius
    x = rx
    y = start.y + startRadius
  }
  points.push({ y: round(y), x: round(x), len: round(len) })

  const introLen = (() => {
    const firstTop = sections[0].top
    return round(len + Math.max(0, firstTop - y))
  })()

  sections.forEach((section, index) => {
    const nextX = sectionX(index, rx, off)
    parts.push(`V${round(section.top + JOG_RISE)}`)
    lineTo(x, section.top + JOG_RISE)
    parts.push(`L${round(nextX)} ${round(section.top + JOG_RISE + JOG_RUN)}`)
    lineTo(nextX, section.top + JOG_RISE + JOG_RUN)
  })

  parts.push(`V${round(end.y - endRadius)}`)
  lineTo(x, end.y - endRadius)
  if (endRadius > 0) {
    parts.push(`A${round(endRadius)} ${round(endRadius)} 0 0 0 ${round(x + endRadius)} ${round(end.y)}`)
    const arcStart = len
    for (let step = 1; step <= ARC_STEPS; step += 1) {
      const phi = Math.PI - ((Math.PI / 2) * step) / ARC_STEPS
      points.push({
        y: round(end.y - endRadius + endRadius * Math.sin(phi)),
        x: round(x + endRadius + endRadius * Math.cos(phi)),
        len: round(arcStart + (endRadius * (Math.PI / 2) * step) / ARC_STEPS),
      })
    }
    len = arcStart + (Math.PI / 2) * endRadius
    x += endRadius
    y = end.y
  }
  parts.push(`H${round(end.x)}`)
  len += end.x - x
  points.push({ y: round(end.y), x: round(end.x), len: round(len) })

  const stops: RouteStop[] = [
    { y: 0, color: 'ink', casing: true },
    ...sections.map((section) => ({ y: section.top, color: section.color, casing: section.casing })),
  ]

  const stations: RouteStation[] = sections.slice(0, -1).map((section, index) => ({
    id: section.id,
    x: sectionX(index, rx, off),
    y: section.top + input.stationTop,
    color: section.color,
  }))

  return {
    d: parts.join(' '),
    total: round(len),
    introLen,
    lineWidth: lw,
    casingWidth: lw + casing * 2,
    width: input.width,
    height: input.height,
    stops,
    stations,
    points,
    yStart: sections[0].top,
    yEnd: end.y,
  }
}

export function pointAtY(route: RouteGeometry, targetY: number): { len: number; x: number } {
  const { points, yStart, yEnd } = route
  const y = Math.max(yStart, Math.min(yEnd, targetY))
  if (y <= points[0].y) return { len: points[0].len, x: points[0].x }

  for (let index = 1; index < points.length; index += 1) {
    const a = points[index - 1]
    const b = points[index]
    if (y <= b.y && b.y > a.y) {
      const t = (y - a.y) / (b.y - a.y)
      return { len: a.len + (b.len - a.len) * t, x: a.x + (b.x - a.x) * t }
    }
  }

  const last = points[points.length - 1]
  return { len: last.len, x: last.x }
}

export function mapMidToLine(route: RouteGeometry, mid: number, pageHeight: number, viewport: number): number {
  const maxMid = pageHeight - viewport / 2
  const extra = route.yEnd - maxMid
  if (extra <= 0) return mid
  const from = maxMid - viewport
  const t = Math.max(0, Math.min(1, (mid - from) / viewport))
  return mid + extra * t
}

export function drawnLength(route: RouteGeometry, lineY: number, introProgress: number): number {
  const intro = route.introLen * introProgress
  if (lineY < route.yStart) return intro
  const reachedEnd = lineY >= route.yEnd
  const scrolled = reachedEnd ? route.total : pointAtY(route, lineY).len
  return Math.max(intro, scrolled)
}
