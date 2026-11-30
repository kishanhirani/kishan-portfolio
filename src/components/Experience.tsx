import { experience, experienceTitle } from '../data/content.ts'
import { Badge } from './Badge.tsx'
import { Section, SectionTitle } from './Section.tsx'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <Section id="experience" station="ink" tone="daylight" labelledBy="experience-title">
      <SectionTitle id="experience-title">{experienceTitle}</SectionTitle>
      <ol className={styles.timeline}>
        {experience.map((entry, index) => (
          <li key={entry.period} className={styles.item}>
            <i className={styles.dot} aria-hidden="true" />
            {index === 0 ? (
              <Badge color="ink" textOn="white">
                {entry.period}
              </Badge>
            ) : (
              <Badge color="white" textOn="ink" outlined>
                {entry.period}
              </Badge>
            )}
            <h3 className={styles.role}>{entry.title}</h3>
            <p className={styles.org}>{entry.org}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
