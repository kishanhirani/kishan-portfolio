import { useLayoutEffect, useRef } from 'react'

export function useStickyTop<T extends HTMLElement>(top: number) {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const pinned = Math.min(top, window.innerHeight - element.offsetHeight)
      element.style.setProperty('--pin-top', `${pinned}px`)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [top])

  return ref
}
