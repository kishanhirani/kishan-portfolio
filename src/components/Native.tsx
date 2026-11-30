import { Fragment } from 'react'
import { native } from '../data/content.ts'
import { Section, SectionTitle } from './Section.tsx'
import styles from './Native.module.css'

export function Native() {
  return (
    <Section station="yellow" id="native" tone="yellow" labelledBy="native-title">
      <div className={styles.cols}>
        <div className={styles.head}>
          <SectionTitle id="native-title">{native.title}</SectionTitle>
          <p className={styles.lead}>{native.lead}</p>
        </div>
        <div className={styles.layers}>
          {native.slabs.map((slab, index) => (
            <Fragment key={slab.id}>
              {index > 0 && (
                <div className={styles.pipes} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              )}
              <div className={`${styles.slab} ${styles[slab.surface]}`} data-slab={slab.id}>
                <h3 className={styles.layer}>{slab.layer}</h3>
                <ul className={styles.list}>
                  {slab.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </Section>
  )
}
