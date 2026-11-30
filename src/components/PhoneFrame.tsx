import type { ReactNode } from 'react'
import type { Screen } from '../data/types.ts'
import { useLightbox } from './Lightbox.tsx'
import styles from './PhoneFrame.module.css'

interface PhoneFrameProps {
  screen: Screen
  caption?: ReactNode
  loading?: 'eager' | 'lazy'
  size?: 'default' | 'small'
  enlargeable?: boolean
}

export function PhoneFrame({ screen, caption, loading = 'lazy', size = 'default', enlargeable = true }: PhoneFrameProps) {
  const { open } = useLightbox()
  const frameClass = `${styles.frame} ${size === 'small' ? styles.small : ''}`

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
          className={`${frameClass} ${styles.trigger}`}
          aria-haspopup="dialog"
          aria-label={`Enlarge screenshot: ${screen.alt}`}
          onClick={(event) => open(screen, event.currentTarget)}
        >
          {image}
        </button>
      ) : (
        <div className={frameClass}>{image}</div>
      )}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}
