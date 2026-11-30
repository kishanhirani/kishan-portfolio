import { alsoMade, alsoMadeTitle } from '../data/content.ts'
import { Section, SectionTitle } from './Section.tsx'
import styles from './AlsoMade.module.css'

export function AlsoMade() {
  return (
    <Section station="ink" tone="white" labelledBy="also-made-title">
      <SectionTitle id="also-made-title" size="card">
        {alsoMadeTitle}
      </SectionTitle>
      <ul className={styles.boxes}>
        {alsoMade.map((item) => (
          <li key={item.name} className={styles.box}>
            <strong className={styles.name}>{item.name}</strong>
            <p className={styles.text}>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
