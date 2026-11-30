import { useEffect, useState, type RefObject } from 'react'
import { layoutTop } from '../lib/layout.ts'
import { buildRoute, type RouteColor, type RouteGeometry } from '../lib/route.ts'

export type RouteState =
  | { status: 'pending' }
  | { status: 'fallback' }
  | { status: 'ready'; route: RouteGeometry; pageTop: number; pageHeight: number }

const PHONE_QUERY = '(max-width: 599px)'
const STATION_TOP = 128
const STATION_TOP_PHONE = 84

function token(style: CSSStyleDeclaration, name: string): number {
  const value = parseFloat(style.getPropertyValue(name))
  if (Number.isNaN(value)) throw new Error(`missing token ${name}`)
  return value
}

function required(page: HTMLElement, selector: string): HTMLElement {
  const element = page.querySelector<HTMLElement>(selector)
  if (!element) throw new Error(`missing ${selector}`)
  return element
}

function measure(page: HTMLElement): RouteState {
  const style = getComputedStyle(page)
  const pageRect = page.getBoundingClientRect()
  const start = required(page, '[data-route-start]').getBoundingClientRect()
  const end = required(page, '[data-route-end]').getBoundingClientRect()
  const hero = required(page, '[data-route-hero]')

  const sections = Array.from(page.querySelectorAll<HTMLElement>('[data-station]')).map((element, index) => ({
    id: element.id || `station-${index}`,
    top: layoutTop(element, page),
    color: element.dataset.station as RouteColor,
    casing: element.dataset.station !== 'white',
  }))

  const route = buildRoute({
    width: page.clientWidth,
    height: page.offsetHeight,
    rx: token(style, '--rx'),
    off: token(style, '--off'),
    lw: token(style, '--lw'),
    casing: token(style, '--casing'),
    stationTop: window.matchMedia(PHONE_QUERY).matches ? STATION_TOP_PHONE : STATION_TOP,
    start: { x: start.left - pageRect.left + 2, y: start.top - pageRect.top + start.height / 2 },
    end: { x: end.left - pageRect.left, y: end.top - pageRect.top + end.height / 2 },
    heroBottom: layoutTop(hero, page) + hero.offsetHeight,
    sections,
  })

  return { status: 'ready', route, pageTop: pageRect.top + window.scrollY, pageHeight: page.offsetHeight }
}

export function useRouteGeometry(layer: RefObject<HTMLElement | null>): RouteState {
  const [state, setState] = useState<RouteState>({ status: 'pending' })

  useEffect(() => {
    const page = layer.current?.parentElement
    if (!page) return

    let frame = 0
    const run = () => {
      frame = 0
      let next: RouteState
      try {
        next = measure(page)
      } catch {
        next = { status: 'fallback' }
      }
      setState((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next))
    }
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(run)
    }

    schedule()
    const observer = new ResizeObserver(schedule)
    observer.observe(page)
    page.querySelectorAll('[data-station]').forEach((element) => observer.observe(element))
    window.addEventListener('load', schedule)
    void document.fonts.ready.then(schedule)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('load', schedule)
    }
  }, [layer])

  return state
}
