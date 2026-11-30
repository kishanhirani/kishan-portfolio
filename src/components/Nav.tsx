import type { CSSProperties } from 'react'
import { hero, meta } from '../data/content.ts'
import { aboutLink, navItems } from '../data/nav.ts'
import { Button } from './Button.tsx'
import styles from './Nav.module.css'

interface NavProps {
  activeId?: string
}

export function Nav({ activeId }: NavProps) {
  return (
    <nav className={styles.nav} aria-label="Sections">
      <div className={styles.inner}>
        <a className={styles.brand} href="#top">
          {meta.name}
        </a>
        <ul className={styles.legend}>
          {navItems.map((item) => {
            const open = item.id === activeId
            const colors = {
              '--c': `var(--${item.colorToken})`,
              '--fg': item.textOn === 'white' ? 'var(--white)' : 'var(--ink)',
            } as CSSProperties

            return (
              <li key={item.id}>
                <a
                  className={styles.leg}
                  href={item.href}
                  style={colors}
                  data-open={open}
                  aria-current={open ? 'true' : undefined}
                >
                  <i aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
        <div className={styles.cta}>
          <a className={styles.about} href={aboutLink.href}>
            {aboutLink.label}
          </a>
          <Button href="#contact" size="sm">
            {hero.contactButton}
          </Button>
        </div>
      </div>
    </nav>
  )
}
