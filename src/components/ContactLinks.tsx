import { contactLinks } from '../data/content.ts'
import { ContactIcon } from './ContactIcon.tsx'
import styles from './ContactLinks.module.css'

export function ContactLinks() {
  return (
    <ul className={styles.links}>
      {contactLinks.map((link) => (
        <li key={link.id}>
          <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer" data-link={link.id}>
            <ContactIcon id={link.id} className={styles.icon} />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
