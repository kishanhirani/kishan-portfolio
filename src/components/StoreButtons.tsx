import type { Project } from '../data/types.ts'
import { Button } from './Button.tsx'
import styles from './StoreButtons.module.css'

export function StoreButtons({ project }: { project: Project }) {
  const { storeLinks, dashboardUrl } = project
  if (!storeLinks && !dashboardUrl) return null

  return (
    <div className={styles.row}>
      {storeLinks?.appStore && (
        <Button href={storeLinks.appStore} external>
          App Store
        </Button>
      )}
      {storeLinks?.googlePlay && (
        <Button href={storeLinks.googlePlay} external>
          Google Play
        </Button>
      )}
      {dashboardUrl && (
        <Button href={dashboardUrl} external>
          Open the web dashboard
        </Button>
      )}
    </div>
  )
}
