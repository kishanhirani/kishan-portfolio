import type { Project } from '../../data/types.ts'
import { FactList, PanelCell, ProjectIntro, ProjectPanel, ShotRow } from '../ProjectPanel.tsx'

export function LvlUpPanel({ project }: { project: Project }) {
  return (
    <ProjectPanel project={project} pinTop={88} titleSize="clamp(44px, 6.4vw, 92px)" layout="textRight">
      <ProjectIntro project={project} area="text">
        <FactList facts={project.facts} />
      </ProjectIntro>
      <PanelCell area="shots">
        <ShotRow shots={project.shots} variant="three" />
      </PanelCell>
    </ProjectPanel>
  )
}
