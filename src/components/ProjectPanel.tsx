import type { CSSProperties, ReactNode } from 'react'
import type { Fact, Project, Shot } from '../data/types.ts'
import { useStickyTop } from '../hooks/useStickyTop.ts'
import { Badge } from './Badge.tsx'
import { PhoneFrame } from './PhoneFrame.tsx'
import { StoreButtons } from './StoreButtons.tsx'
import styles from './ProjectPanel.module.css'

type Area = 'full' | 'text' | 'shots'

const areaClass: Record<Area, string> = {
  full: styles.full,
  text: styles.text,
  shots: styles.shotsCell,
}

interface ProjectPanelProps {
  project: Project
  pinTop: number
  titleSize: string
  layout?: 'stacked' | 'textLeft' | 'textRight'
  children: ReactNode
}

export function ProjectPanel({ project, pinTop, titleSize, layout = 'stacked', children }: ProjectPanelProps) {
  const ref = useStickyTop<HTMLElement>(pinTop)
  const foreground = project.textOn === 'white' ? 'var(--white)' : 'var(--ink)'
  const style = {
    background: `var(--${project.colorToken})`,
    color: foreground,
    '--panel-fg': foreground,
    '--title-size': titleSize,
  } as CSSProperties

  return (
    <section ref={ref} id={project.id} data-station={project.colorToken} className={styles.panel} style={style} aria-labelledby={`${project.id}-title`}>
      <div className={`${styles.cols} ${styles[layout]}`}>{children}</div>
    </section>
  )
}

interface PanelCellProps {
  area?: Area
  children: ReactNode
}

export function PanelCell({ area = 'full', children }: PanelCellProps) {
  return <div className={areaClass[area]}>{children}</div>
}

interface ProjectIntroProps {
  project: Project
  area?: Area
  children?: ReactNode
}

export function ProjectIntro({ project, area = 'full', children }: ProjectIntroProps) {
  const inverse = project.textOn === 'white'

  return (
    <div className={`${areaClass[area]} ${styles.intro}`}>
      <Badge color={inverse ? 'white' : 'ink'} textOn={inverse ? 'ink' : 'white'}>
        {project.badge}
      </Badge>
      <h2 id={`${project.id}-title`} className={styles.title}>
        {project.name}
      </h2>
      <p className={styles.lead}>{project.lead}</p>
      {children}
      <StoreButtons project={project} />
    </div>
  )
}

export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <ul className={styles.list}>
      {facts.map((fact) => (
        <li key={fact.text}>{fact.text}</li>
      ))}
    </ul>
  )
}

export function FactGrid({ facts }: { facts: Fact[] }) {
  return (
    <ul className={styles.facts}>
      {facts.map((fact) => (
        <li key={fact.text}>
          {fact.label && <strong>{fact.label}</strong>}
          {fact.text}
        </li>
      ))}
    </ul>
  )
}

interface ShotRowProps {
  shots: Shot[]
  variant: 'three' | 'four' | 'big'
}

export function ShotRow({ shots, variant }: ShotRowProps) {
  return (
    <ul className={`${styles.shots} ${styles[variant]}`}>
      {shots.map((shot) => (
        <li key={shot.screen.id}>
          <PhoneFrame screen={shot.screen} caption={shot.caption} />
        </li>
      ))}
    </ul>
  )
}
