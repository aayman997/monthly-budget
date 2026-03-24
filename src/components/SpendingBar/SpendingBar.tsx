import type { Category } from "../../types";
import { EGP } from "../../data/categories";
import styles from "./SpendingBar.module.css";

interface SpendingBarProps {
  categories: Record<string, Category>;
  catTotals: Record<string, number>;
  grandTotal: number;
}

export default function SpendingBar({ categories, catTotals, grandTotal }: SpendingBarProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>Spending Breakdown</div>
      <div className={styles.bar}>
        {Object.entries(categories).map(([key, cat]) => {
          const pct = grandTotal > 0 ? (catTotals[key] / grandTotal) * 100 : 0;
          if (pct < 1) return null;
          return (
            <div
              key={key}
              title={`${cat.label}: ${EGP(catTotals[key])} (${Math.round(pct)}%)`}
              className={styles.segment}
              style={{ width: `${pct}%`, background: cat.color, minWidth: pct > 5 ? "auto" : 0 }}
            >
              {pct > 8 ? `${Math.round(pct)}%` : ""}
            </div>
          );
        })}
      </div>
      <div className={styles.legend}>
        {Object.entries(categories).map(([key, cat]) => (
          <div key={key} className={styles.legendItem}>
            <div className={styles.legendDot} style={{ background: cat.color }} />
            <span className={styles.legendLabel}>{cat.label}</span>
            <span className={styles.legendValue}>{EGP(catTotals[key])}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
