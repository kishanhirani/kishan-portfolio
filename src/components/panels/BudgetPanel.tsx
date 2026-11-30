import type { Project } from '../../data/types.ts'
import { Button } from '../Button.tsx'
import { FactList, PanelCell, ProjectIntro, ProjectPanel, ShotRow } from '../ProjectPanel.tsx'
import styles from './BudgetPanel.module.css'

export function BudgetPanel({ project }: { project: Project }) {
  return (
    <ProjectPanel project={project} pinTop={112} titleSize="clamp(36px, 4.8vw, 64px)" layout="textLeft">
      <ProjectIntro project={project} area="text">
        <FactList facts={project.facts} />
        {project.storeLinks && (
          <div className={styles.stores}>
            <Button href={project.storeLinks.appStore} external>
              App Store
            </Button>
            <Button href={project.storeLinks.googlePlay} external>
              Google Play
            </Button>
          </div>
        )}
      </ProjectIntro>
      <PanelCell area="shots">
        <ShotRow shots={project.shots} variant="three" />
      </PanelCell>
    </ProjectPanel>
  )
}
