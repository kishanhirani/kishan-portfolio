import { ticker } from '../data/content.ts'
import { useReducedMotion } from '../hooks/useReducedMotion.ts'
import styles from './Ticker.module.css'

interface BandProps {
  items: string[]
  className: string
  loop: boolean
}

function Band({ items, className, loop }: BandProps) {
  return (
    <div className={`${styles.band} ${className}`}>
      <ul className={styles.track} role="list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
        {loop &&
          items.map((item) => (
            <li key={`dup-${item}`} aria-hidden="true">
              {item}
            </li>
          ))}
      </ul>
    </div>
  )
}

const reversed = [...ticker].reverse()

export function Ticker() {
  const reducedMotion = useReducedMotion()

  return (
    <section className={styles.ticker} aria-label="Technologies">
      <div className={styles.bands}>
        <Band items={ticker} className={styles.ink} loop={!reducedMotion} />
        <Band items={reversed} className={`${styles.yellow} ${styles.reverse}`} loop={!reducedMotion} />
      </div>
    </section>
  )
}
