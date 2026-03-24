import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <div className={styles.tips}>
        <div className={styles.tipsTitle}>💡 Zone Diet Budget Tips</div>
        <div className={styles.tipsBody}>
          Shop vegetables & fruits at local baladi markets (20-35% cheaper than Carrefour/Metro). Buy chicken and eggs in bulk from Obour wholesale market. Seasonal fruits keep costs down — oranges in winter, mangoes in summer. The Zone's emphasis on lean protein makes Egypt's cheap chicken breast (200 EGP/kg at market) your best friend. Nuts and olive oil are the expensive Zone fat sources — consider local peanuts (cheaper) as partial substitute.
        </div>
      </div>
      <div className={styles.disclaimer}>
        Prices based on Cairo market data · March 2026 · ~50 EGP/USD
      </div>
    </>
  );
}
