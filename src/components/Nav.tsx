import { meta } from '../data/content.ts'
import { navItems } from '../data/nav.ts'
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
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                className={styles.leg}
                href={item.href}
                title={item.label}
                aria-current={item.id === activeId ? 'true' : undefined}
              >
                <span className={styles.dot} aria-hidden="true" style={{ background: `var(--${item.colorToken})` }} />
                <span className={styles.label} data-label={item.label}>
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.cta}>
          <Button href={meta.mailto} size="sm">
            Email me
          </Button>
        </div>
      </div>
    </nav>
  )
}
