import { contact, meta } from '../data/content.ts'
import { Button } from './Button.tsx'
import { ContactLinks } from './ContactLinks.tsx'
import { Section } from './Section.tsx'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <Section station="white" as="footer" id="contact" tone="ink" labelledBy="contact-title">
      <div className={styles.stack}>
        <h2 id="contact-title" className={styles.title}>
          {contact.title}
        </h2>
        <div className={styles.end} data-route-end>
          <Button href={meta.mailto} variant="light" size="lg">
            {contact.buttonLabel}
          </Button>
        </div>
        <ContactLinks />
        <p className={styles.location}>{contact.location}</p>
      </div>
    </Section>
  )
}
