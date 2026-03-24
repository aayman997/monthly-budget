import styles from "./Toggle.module.css";

export default function Toggle({ checked, onChange }: { checked: boolean; onChange: (val: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={styles.toggle}
      style={{ backgroundColor: checked ? "#22c55e" : "#334155" }}
    >
      <div className={styles.knob} style={{ left: checked ? 18 : 2 }} />
    </button>
  );
}
