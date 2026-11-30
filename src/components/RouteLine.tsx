import { useEffect, useRef, type CSSProperties } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.ts'
import { useRouteGeometry } from '../hooks/useRouteGeometry.ts'
import { drawnLength, mapMidToLine, pointAtY, type RouteGeometry } from '../lib/route.ts'
import { Station } from './Station.tsx'
import styles from './RouteLine.module.css'

const INTRO_MS = 1100

function ease(t: number): number {
  return 1 - (1 - t) ** 3
}

function Gradient({ id, route, casing }: { id: string; route: RouteGeometry; casing: boolean }) {
  const { stops, height } = route
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={height}>
      {stops.flatMap((stop, index) => {
        const next = stops[index + 1]?.y ?? height
        const style = {
          stopColor: casing ? 'var(--white)' : `var(--${stop.color})`,
          stopOpacity: casing && !stop.casing ? 0 : 1,
        } as CSSProperties
        return [
          <stop key={`${index}a`} offset={stop.y / height} style={style} />,
          <stop key={`${index}b`} offset={next / height} style={style} />,
        ]
      })}
    </linearGradient>
  )
}

export function RouteLine() {
  const layerRef = useRef<HTMLDivElement>(null)
  const casingRef = useRef<SVGPathElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const introStart = useRef<number | null>(null)
  const state = useRouteGeometry(layerRef)
  const reduced = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.route = state.status === 'fallback' ? 'fallback' : 'line'
    return () => {
      delete document.documentElement.dataset.route
    }
  }, [state.status])

  useEffect(() => {
    if (state.status !== 'ready') return
    const { route, pageTop, pageHeight } = state
    const paths = [casingRef.current, lineRef.current]
    const dot = dotRef.current

    if (reduced) {
      paths.forEach((path) => path?.style.removeProperty('stroke-dasharray'))
      paths.forEach((path) => path?.style.removeProperty('stroke-dashoffset'))
      return
    }

    let viewport = window.innerHeight
    let frame = 0
    introStart.current ??= performance.now()

    const draw = (now: number) => {
      frame = 0
      const t = Math.min(1, (now - (introStart.current ?? now)) / INTRO_MS)
      const mid = window.scrollY + viewport / 2 - pageTop
      const lineY = mapMidToLine(route, mid, pageHeight, viewport)
      const length = drawnLength(route, lineY, ease(t))
      paths.forEach((path) => {
        if (!path) return
        path.style.strokeDasharray = `${route.total}`
        path.style.strokeDashoffset = `${route.total - length}`
      })
      if (dot) {
        const y = Math.max(route.yStart, Math.min(route.yEnd, lineY))
        dot.style.transform = `translate3d(${pointAtY(route, y).x}px, ${y}px, 0)`
      }
      if (t < 1) frame = requestAnimationFrame(draw)
    }
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(draw)
    }
    const onResize = () => {
      viewport = window.innerHeight
      schedule()
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
    }
  }, [state, reduced])

  const route = state.status === 'ready' ? state.route : null

  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true" data-route-layer>
      {route && (
        <>
          <svg className={styles.svg} width={route.width} height={route.height}>
            <defs>
              <Gradient id="route-casing" route={route} casing />
              <Gradient id="route-color" route={route} casing={false} />
            </defs>
            <path
              ref={casingRef}
              d={route.d}
              fill="none"
              stroke="url(#route-casing)"
              strokeWidth={route.casingWidth}
              strokeLinejoin="round"
              data-route-casing
            />
            <path
              ref={lineRef}
              d={route.d}
              fill="none"
              stroke="url(#route-color)"
              strokeWidth={route.lineWidth}
              strokeLinejoin="round"
              data-route-path
            />
          </svg>
          {route.stations.map((station) => (
            <Station
              key={station.id}
              className={styles.station}
              style={{ left: `calc(${station.x}px - var(--stn) / 2)`, top: station.y }}
            />
          ))}
          {!reduced && <span ref={dotRef} className={styles.dot} data-route-dot />}
        </>
      )}
    </div>
  )
}
