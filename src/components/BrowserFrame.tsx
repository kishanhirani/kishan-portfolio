import { useState } from 'react'
import type { WebTab } from '../data/types.ts'
import { useLightbox } from './Lightbox.tsx'
import styles from './BrowserFrame.module.css'

interface BrowserFrameProps {
  tabs: WebTab[]
  defaultTabId: string
  label: string
}

export function BrowserFrame({ tabs, defaultTabId, label }: BrowserFrameProps) {
  const [activeId, setActiveId] = useState(defaultTabId)
  const { open } = useLightbox()
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0]

  return (
    <div className={styles.browser}>
      <div className={styles.bar} role="group" aria-label={label}>
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" className={styles.lastDot} />
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={styles.tab}
            aria-pressed={tab.id === active.id}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={styles.screen}
        aria-haspopup="dialog"
        aria-label={`Enlarge screenshot: ${active.screen.alt}`}
        onClick={(event) => open(active.screen, event.currentTarget)}
      >
        <img
          className={styles.image}
          src={active.screen.src}
          alt={active.screen.alt}
          width={active.screen.width}
          height={active.screen.height}
          loading="lazy"
          decoding="async"
        />
      </button>
    </div>
  )
}
