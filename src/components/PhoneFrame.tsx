import type { ReactNode } from 'react'
import type { Screen } from '../data/types.ts'
import { useLightbox } from './Lightbox.tsx'
import styles from './PhoneFrame.module.css'

interface PhoneFrameProps {
  screen: Screen
  caption?: ReactNode
  loading?: 'eager' | 'lazy'
  enlargeable?: boolean
}

function DeviceParts() {
  return (
    <>
      <span className={styles.island} aria-hidden="true" data-phone-island />
      <span className={styles.indicator} aria-hidden="true" data-phone-indicator />
      <span className={`${styles.side} ${styles.silent}`} aria-hidden="true" />
      <span className={`${styles.side} ${styles.volumeUp}`} aria-hidden="true" />
      <span className={`${styles.side} ${styles.volumeDown}`} aria-hidden="true" />
      <span className={`${styles.side} ${styles.power}`} aria-hidden="true" />
    </>
  )
}

export function PhoneFrame({ screen, caption, loading = 'lazy', enlargeable = true }: PhoneFrameProps) {
  const { open } = useLightbox()

  const image = (
    <img
      className={styles.image}
      src={screen.src}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      loading={loading}
      decoding="async"
    />
  )

  return (
    <figure className={styles.figure}>
      {enlargeable ? (
        <button
          type="button"
          className={`${styles.frame} ${styles.trigger}`}
          aria-haspopup="dialog"
          aria-label={`Enlarge screenshot: ${screen.alt}`}
          data-phone-frame
          onClick={(event) => open(screen, event.currentTarget)}
        >
          {image}
          <DeviceParts />
        </button>
      ) : (
        <div className={styles.frame} data-phone-frame>
          {image}
          <DeviceParts />
        </div>
      )}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}
