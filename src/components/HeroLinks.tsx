import { contactLinks } from '../data/content.ts'
import { ContactIcon } from './ContactIcon.tsx'
import styles from './HeroLinks.module.css'

export function HeroLinks() {
  return (
    <ul className={styles.links} aria-label="Find me elsewhere">
      {contactLinks.map((link) => (
        <li key={link.id}>
          <a
            className={styles.link}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            data-link={link.id}
          >
            <ContactIcon id={link.id} className={styles.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
