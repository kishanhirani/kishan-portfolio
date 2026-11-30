import { projectById } from '../data/projects.ts'
import { BudgetPanel } from './panels/BudgetPanel.tsx'
import { LvlUpPanel } from './panels/LvlUpPanel.tsx'
import { MammaPanel } from './panels/MammaPanel.tsx'
import { MapRankingPanel } from './panels/MapRankingPanel.tsx'
import styles from './ProjectPanels.module.css'

export function ProjectPanels() {
  return (
    <div className={styles.stack}>
      <MapRankingPanel project={projectById('ranking')} />
      <LvlUpPanel project={projectById('lvlup')} />
      <MammaPanel project={projectById('mamma')} />
      <BudgetPanel project={projectById('budget')} />
    </div>
  )
}
