import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import type { Screen } from '../data/types.ts'
import styles from './Lightbox.module.css'

interface LightboxApi {
  open: (screen: Screen, trigger: HTMLElement) => void
}

const LightboxContext = createContext<LightboxApi | null>(null)

export function useLightbox(): LightboxApi {
  const api = useContext(LightboxContext)
  if (!api) throw new Error('useLightbox must be used inside LightboxProvider')
  return api
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((next: Screen, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setScreen(next)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const api = useMemo(() => ({ open }), [open])

  const handleClose = () => {
    setScreen(null)
    triggerRef.current?.focus()
    triggerRef.current = null
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <LightboxContext.Provider value={api}>
      {children}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={screen ? `Enlarged view: ${screen.alt}` : 'Enlarged view'}
        onClose={handleClose}
        onClick={handleBackdropClick}
      >
        {screen && (
          <img
            className={styles.image}
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            decoding="async"
          />
        )}
        <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </dialog>
    </LightboxContext.Provider>
  )
}
