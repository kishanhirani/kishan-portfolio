import type { Project } from '../../data/types.ts'
import { FactList, PanelCell, ProjectIntro, ProjectPanel, ShotRow } from '../ProjectPanel.tsx'

export function BudgetPanel({ project }: { project: Project }) {
  return (
    <ProjectPanel project={project} pinTop={112} titleSize="clamp(36px, 4.8vw, 64px)" layout="textLeft">
      <ProjectIntro project={project} area="text">
        <FactList facts={project.facts} />
      </ProjectIntro>
      <PanelCell area="shots">
        <ShotRow shots={project.shots} variant="three" />
      </PanelCell>
    </ProjectPanel>
  )
}
