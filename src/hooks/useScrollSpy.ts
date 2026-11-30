import { useEffect, useState } from 'react'

export function useScrollSpy(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState<string>()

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

  return activeId
}
