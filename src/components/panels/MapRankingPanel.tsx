import type { Project } from '../../data/types.ts'
import { BrowserFrame } from '../BrowserFrame.tsx'
import { FactGrid, PanelCell, ProjectIntro, ProjectPanel, ShotRow } from '../ProjectPanel.tsx'

export function MapRankingPanel({ project }: { project: Project }) {
  return (
    <ProjectPanel project={project} pinTop={76} titleSize="clamp(36px, 6vw, 84px)">
      <ProjectIntro project={project} />
      {project.webTabs && project.defaultWebTabId && (
        <PanelCell>
          <BrowserFrame tabs={project.webTabs} defaultTabId={project.defaultWebTabId} label="Choose a web dashboard screen" />
        </PanelCell>
      )}
      <PanelCell>
        <ShotRow shots={project.shots} variant="big" />
      </PanelCell>
      <PanelCell>
        <FactGrid facts={project.facts} />
      </PanelCell>
    </ProjectPanel>
  )
}
