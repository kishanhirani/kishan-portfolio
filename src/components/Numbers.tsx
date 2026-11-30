import { numbers, numbersTitle } from '../data/content.ts'
import styles from './Numbers.module.css'

export function Numbers() {
  return (
    <section data-station="cobalt" className={styles.numbers} aria-labelledby="numbers-title">
      <div className={styles.wrap}>
        <h2 id="numbers-title" className={styles.title}>
          {numbersTitle}
        </h2>
        <ul className={styles.list}>
          {numbers.map((stat) => (
            <li key={stat.label} className={styles.item}>
              <i className={styles.dot} aria-hidden="true" />
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
