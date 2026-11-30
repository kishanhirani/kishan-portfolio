import type { ReactNode } from 'react'
import type { LineColor, TextOn } from '../data/types.ts'
import styles from './Badge.module.css'

interface BadgeProps {
  color: LineColor | 'white' | 'ink'
  textOn: TextOn
  outlined?: boolean
  children: ReactNode
}

export function Badge({ color, textOn, outlined = false, children }: BadgeProps) {
  return (
    <span
      className={`${styles.badge} ${outlined ? styles.outlined : ''}`}
      style={{ background: `var(--${color})`, color: textOn === 'white' ? 'var(--white)' : 'var(--ink)' }}
    >
      {children}
    </span>
  )
}
