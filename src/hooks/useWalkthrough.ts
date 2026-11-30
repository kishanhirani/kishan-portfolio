import { useCallback, useEffect, useRef, useState } from 'react'
import type { WalkthroughPrompt } from '../data/types.ts'
import { useReducedMotion } from './useReducedMotion.ts'

export const STEP_MS = 600

export type StepState = 'waiting' | 'working' | 'done'

export function stepStateAt(index: number, lit: number): StepState {
  if (index < lit) return 'done'
  return index === lit ? 'working' : 'waiting'
}

export function useWalkthrough(prompts: WalkthroughPrompt[]) {
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const [lit, setLit] = useState(prompts[0].steps.length)
  const timer = useRef<number | undefined>(undefined)

  const stop = useCallback(() => {
    if (timer.current === undefined) return
    window.clearInterval(timer.current)
    timer.current = undefined
  }, [])

  useEffect(() => stop, [stop])

  const select = useCallback(
    (index: number) => {
      stop()
      setSelected(index)
      const total = prompts[index].steps.length
      if (reduced) {
        setLit(total)
        return
      }
      setLit(0)
      let count = 0
      timer.current = window.setInterval(() => {
        count += 1
        setLit(count)
        if (count >= total) stop()
      }, STEP_MS)
    },
    [prompts, reduced, stop],
  )

  return { selected, lit, select }
}
