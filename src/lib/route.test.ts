import { describe, expect, it } from 'vitest'
import { buildRoute, drawnLength, mapMidToLine, pointAtY, sectionX, type RouteInput } from './route.ts'

const input = (rx: number, off: number): RouteInput => ({
  width: 1440,
  height: 3000,
  rx,
  off,
  lw: 12,
  casing: 5,
  stationTop: 128,
  start: { x: 1300, y: 700 },
  end: { x: 120, y: 2800 },
  heroBottom: 760,
  sections: [
    { id: 'a', top: 760, color: 'cobalt', casing: true },
    { id: 'b', top: 1400, color: 'aqua', casing: true },
    { id: 'c', top: 2100, color: 'white', casing: false },
  ],
})

describe('buildRoute', () => {
  it('alternates the rail between rx and rx plus the shift', () => {
    expect([0, 1, 2, 3].map((i) => sectionX(i, 48, 24))).toEqual([72, 48, 72, 48])
    expect([0, 1].map((i) => sectionX(i, 14, 0))).toEqual([14, 14])
  })

  it('draws one path that ends at the contact button', () => {
    const route = buildRoute(input(48, 24))
    expect(route.d.startsWith('M1300 700')).toBe(true)
    expect(route.d.trim().endsWith('H120')).toBe(true)
    const last = route.points[route.points.length - 1]
    expect(last).toMatchObject({ x: 120, y: 2800 })
    expect(last.len).toBeCloseTo(route.total, 1)
  })

  it('has one station per section except the contact section, on the right rail', () => {
    const route = buildRoute(input(48, 24))
    expect(route.stations.map((s) => [s.id, s.x, s.y])).toEqual([
      ['a', 72, 888],
      ['b', 48, 1528],
    ])
  })

  it('changes colour at each section top and drops the casing on the last section', () => {
    const route = buildRoute(input(48, 24))
    expect(route.stops.map((s) => [s.y, s.color, s.casing])).toEqual([
      [0, 'ink', true],
      [760, 'cobalt', true],
      [1400, 'aqua', true],
      [2100, 'white', false],
    ])
    expect(route.casingWidth).toBe(22)
  })

  it('keeps every y monotonic so scroll can map to a length', () => {
    const route = buildRoute(input(28, 24))
    for (let i = 1; i < route.points.length; i += 1) {
      expect(route.points[i].y).toBeGreaterThanOrEqual(route.points[i - 1].y)
      expect(route.points[i].len).toBeGreaterThanOrEqual(route.points[i - 1].len)
    }
  })
})

describe('drawing', () => {
  const route = buildRoute(input(48, 24))

  it('shows only the intro until the scroll reaches the first section', () => {
    expect(drawnLength(route, 100, 0)).toBe(0)
    expect(drawnLength(route, 100, 1)).toBeCloseTo(route.introLen, 1)
  })

  it('grows with scroll and is complete at the end', () => {
    const a = drawnLength(route, 1200, 1)
    const b = drawnLength(route, 2000, 1)
    expect(b).toBeGreaterThan(a)
    expect(drawnLength(route, route.yEnd, 1)).toBe(route.total)
  })

  it('maps the mid line so the last scroll position reaches the button', () => {
    const page = 3000
    const viewport = 900
    const lastMid = page - viewport / 2
    expect(mapMidToLine(route, lastMid, page, viewport)).toBeCloseTo(route.yEnd, 1)
    expect(mapMidToLine(route, 1000, page, viewport)).toBe(1000)
  })

  it('interpolates the x position along the 45 degree bend', () => {
    const at = pointAtY(route, 1400 + 12 + 12)
    expect(at.x).toBeGreaterThan(48)
    expect(at.x).toBeLessThan(72)
  })
})
