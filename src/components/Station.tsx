import type { CSSProperties } from 'react'
import styles from './Station.module.css'

interface StationProps {
  className?: string
  style?: CSSProperties
}

export function Station({ className = '', style }: StationProps) {
  return <span className={`${styles.station} ${className}`} style={style} aria-hidden="true" />
}
