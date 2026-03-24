import styles from "./QtyControl.module.css";

export default function QtyControl({ value, onChange, step = 1 }: { value: number; onChange: (val: number) => void; step?: number }) {
  return (
    <div className={styles.wrapper}>
      <button className={styles.button} onClick={() => onChange(Math.max(0, value - step))}>−</button>
      <span className={styles.value}>{value % 1 === 0 ? value : value.toFixed(1)}</span>
      <button className={styles.button} onClick={() => onChange(value + step)}>+</button>
    </div>
  );
}
