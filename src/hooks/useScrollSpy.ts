import { useEffect, useState } from 'react'
import { landingScrollTop } from '../lib/layout.ts'

const NAV_HEIGHT = 76
const GIVE_UP_EVENTS = ['wheel', 'touchstart', 'keydown'] as const

function readHash(): string {
  return decodeURIComponent(window.location.hash.slice(1))
}

function useHashLanding(): boolean {
  const [settled, setSettled] = useState(() => readHash() === '')

  useEffect(() => {
    const id = readHash()
    const target = id ? document.getElementById(id) : null
    if (!target) {
      const frame = requestAnimationFrame(() => setSettled(true))
      return () => cancelAnimationFrame(frame)
    }

    let active = true
    const land = () => {
      if (active) window.scrollTo({ top: landingScrollTop(target, NAV_HEIGHT), behavior: 'instant' })
    }
    const stop = () => {
      active = false
    }

    GIVE_UP_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }))
    const frame = requestAnimationFrame(land)
    const settle = () => {
      land()
      requestAnimationFrame(() => setSettled(true))
    }
    void document.fonts.ready.then(settle)

    return () => {
      active = false
      cancelAnimationFrame(frame)
      GIVE_UP_EVENTS.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [])

  return settled
}

export function useScrollSpy(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState<string>()
  const settled = useHashLanding()

  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return

    const crossing = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) crossing.add(entry.target.id)
          else crossing.delete(entry.target.id)
        })
        setActiveId([...ids].reverse().find((id) => crossing.has(id)))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [ids])

  useEffect(() => {
    if (!settled) return
    const current = readHash()
    if (activeId) {
      if (current !== activeId) window.history.replaceState(null, '', `#${activeId}`)
    } else if (ids.includes(current)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
  }, [activeId, ids, settled])

  return activeId
}
