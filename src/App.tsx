import styles from './App.module.css'

export default function App() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.name}>Kishan Hirani</h1>
        <p className={styles.role}>Full-Stack Mobile Developer</p>
        <p className={styles.soon}>Coming soon</p>
      </div>
    </main>
  )
}
