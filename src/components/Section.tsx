import type { ReactNode } from 'react'
import styles from './Section.module.css'

type Tone = 'white' | 'daylight' | 'green' | 'yellow' | 'ink'

interface SectionProps {
  id?: string
  tone: Tone
  labelledBy: string
  as?: 'section' | 'footer'
  children: ReactNode
}

export function Section({ id, tone, labelledBy, as: Tag = 'section', children }: SectionProps) {
  return (
    <Tag id={id} className={`${styles.section} ${styles[tone]}`} aria-labelledby={labelledBy}>
      <div className={styles.wrap}>{children}</div>
    </Tag>
  )
}

interface SectionTitleProps {
  id: string
  size?: 'section' | 'card'
  children: ReactNode
}

export function SectionTitle({ id, size = 'section', children }: SectionTitleProps) {
  return (
    <h2 id={id} className={size === 'card' ? styles.titleCard : styles.title}>
      {children}
    </h2>
  )
}
