import { howIWork } from '../data/content.ts'
import { Section, SectionTitle } from './Section.tsx'
import styles from './HowIWork.module.css'

export function HowIWork() {
  return (
    <Section station="ink" tone="daylight" labelledBy="how-title">
      <SectionTitle id="how-title">{howIWork.title}</SectionTitle>
      <ul className={styles.cards}>
        {howIWork.cards.map((card) => (
          <li key={card.text} className={styles.card} style={{ borderTopColor: `var(--${card.colorToken})` }}>
            {card.text}
          </li>
        ))}
      </ul>
    </Section>
  )
}
