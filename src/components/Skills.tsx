import { skills, skillsTitle } from '../data/skills.ts'
import { Section, SectionTitle } from './Section.tsx'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <Section station="ink" tone="white" labelledBy="skills-title">
      <SectionTitle id="skills-title">{skillsTitle}</SectionTitle>
      <ul className={styles.rows}>
        {skills.map((group) => (
          <li key={group.id} className={styles.row} data-color={group.colorToken}>
            <div className={styles.name}>
              <i className={styles.mark} style={{ background: `var(--${group.colorToken})` }} aria-hidden="true" />
              <h3 className={styles.group}>{group.name}</h3>
            </div>
            <ul className={styles.chips}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
