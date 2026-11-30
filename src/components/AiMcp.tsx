import { ai, walkthrough } from '../data/content.ts'
import { stepStateAt, useWalkthrough } from '../hooks/useWalkthrough.ts'
import { Section, SectionTitle } from './Section.tsx'
import styles from './AiMcp.module.css'

const stateLabel = { waiting: ai.stepStates[0], working: ai.stepStates[1], done: ai.stepStates[2] }

export function AiMcp() {
  const { selected, lit, select } = useWalkthrough(walkthrough)
  const active = walkthrough[selected]
  const finished = lit >= active.steps.length

  return (
    <Section station="green" id="ai" tone="green" labelledBy="ai-title">
      <div className={styles.cols}>
        <div className={styles.head}>
          <SectionTitle id="ai-title">{ai.title}</SectionTitle>
        </div>
        <ul className={styles.facts}>
          {ai.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className={styles.demo}>
          <div className={styles.prompts} role="group" aria-label="Choose a prompt">
            {walkthrough.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={styles.prompt}
                aria-pressed={index === selected}
                onClick={() => select(index)}
              >
                {item.prompt}
              </button>
            ))}
          </div>
          <div className={styles.card}>
            <ol className={styles.steps}>
              {active.steps.map((step, index) => {
                const state = stepStateAt(index, lit)
                return (
                  <li key={step} className={styles.step} data-state={state}>
                    <i className={styles.dot} aria-hidden="true" />
                    <span className={styles.stepText}>{step}</span>
                    <span className={styles.status}>{stateLabel[state]}</span>
                  </li>
                )
              })}
            </ol>
            <div className={styles.reply} aria-live="polite">
              {finished ? active.reply : ai.workingLabel}
            </div>
            <p className={styles.note}>{ai.disclaimer}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
