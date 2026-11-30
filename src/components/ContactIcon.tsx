import { contactIconPaths, type ContactIconId } from '../data/contactIcons.ts'

interface ContactIconProps {
  id: ContactIconId
  className?: string
}

export function ContactIcon({ id, className }: ContactIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={contactIconPaths[id]} />
    </svg>
  )
}
