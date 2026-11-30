import type { Project } from '../../data/types.ts'
import { FactList, PanelCell, ProjectIntro, ProjectPanel, ShotRow } from '../ProjectPanel.tsx'

export function MammaPanel({ project }: { project: Project }) {
  return (
    <ProjectPanel project={project} pinTop={100} titleSize="clamp(34px, 6.6vw, 92px)">
      <ProjectIntro project={project} />
      <PanelCell>
        <FactList facts={project.facts} />
      </PanelCell>
      <PanelCell>
        <ShotRow shots={project.shots} variant="four" />
      </PanelCell>
    </ProjectPanel>
  )
}
