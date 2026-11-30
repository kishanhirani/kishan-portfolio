import { hero, meta } from '../data/content.ts'
import { heroPhones } from '../data/projects.ts'
import { Badge } from './Badge.tsx'
import { Button } from './Button.tsx'
import { HeroLinks } from './HeroLinks.tsx'
import styles from './Hero.module.css'
import { PhoneFrame } from './PhoneFrame.tsx'

export function Hero() {
  return (
    <section id="top" data-route-hero className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div className={styles.intro}>
            <h1 id="hero-title" className={styles.name}>
              Kishan <br />
              Hirani
            </h1>
            <p className={styles.role}>{meta.role}</p>
            <p className={styles.lead}>{hero.line}</p>
            <p>{hero.location}</p>
            <div className={styles.actions}>
              <Button href="#contact">{hero.contactButton}</Button>
              <Button href="#ranking" variant="ghost">
                {hero.workButton}
              </Button>
            </div>
            <HeroLinks />
          </div>
          <div className={styles.fan} role="group" aria-label="Four apps I work on">
            {heroPhones.map((phone) => (
              <a key={phone.projectId} className={styles.link} href={phone.href}>
                <div className={styles.lift}>
                  <PhoneFrame screen={phone.screen} loading="eager" enlargeable={false} />
                </div>
                <Badge color={phone.colorToken} textOn={phone.textOn} outlined>
                  {phone.pill}
                </Badge>
              </a>
            ))}
          </div>
        </div>
        <div className={styles.start} aria-hidden="true">
          <span className={styles.terminus} data-route-start />
        </div>
      </div>
    </section>
  )
}
