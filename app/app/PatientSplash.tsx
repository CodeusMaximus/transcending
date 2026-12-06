import styles from "./PatientSplash.module.css";

export default function PatientSplash() {
  return (
    <div className={styles.splash} aria-hidden="true" data-patient-splash>
      <span className={styles.mark}>
        <span />
        <span />
        <span />
      </span>
      <span className={styles.title}>Transcending Psychiatry</span>
      <span className={styles.subtitle}>Patient App</span>
    </div>
  );
}
