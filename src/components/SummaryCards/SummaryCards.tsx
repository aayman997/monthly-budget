import { EGP, USD_RATE } from "../../data/categories";
import styles from "./SummaryCards.module.css";

interface SummaryCardsProps {
  grandTotal: number;
  remaining: number;
  salary: number;
  onSalaryChange: (val: number) => void;
}

export default function SummaryCards({ grandTotal, remaining, salary, onSalaryChange }: SummaryCardsProps) {
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.label}>Total Spend</div>
        <div className={styles.value} style={{ color: "#f59e0b" }}>{EGP(grandTotal)}</div>
        <div className={styles.sub}>~${Math.round(grandTotal / USD_RATE)} USD</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Remaining</div>
        <div className={styles.value} style={{ color: remaining >= 0 ? "#22c55e" : "#ef4444" }}>{EGP(remaining)}</div>
        <div className={styles.salaryRow}>
          <span className={styles.salaryLabel}>Salary:</span>
          <input
            type="number"
            value={salary}
            onChange={(e) => onSalaryChange(+e.target.value)}
            className={styles.salaryInput}
          />
        </div>
      </div>
    </div>
  );
}
