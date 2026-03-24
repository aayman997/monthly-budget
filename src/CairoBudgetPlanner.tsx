import { useState, useMemo, useCallback, useEffect } from "react";
import type { BudgetItem, ItemState } from "./types";
import { CATEGORIES } from "./data/categories";

const STORAGE_KEY = "cairo-budget-data";

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore corrupt data */ }
  return null;
}
import SummaryCards from "./components/SummaryCards/SummaryCards";
import SpendingBar from "./components/SpendingBar/SpendingBar";
import CategorySection from "./components/CategorySection/CategorySection";
import Footer from "./components/Footer/Footer";
import styles from "./CairoBudgetPlanner.module.css";

export default function CairoBudgetPlanner() {
  const [items, setItems] = useState<Record<string, ItemState>>(() => {
    const saved = loadSaved();
    if (saved?.items) return saved.items;
    const init: Record<string, ItemState> = {};
    Object.entries(CATEGORIES).forEach(([, cat]) => {
      cat.items.forEach((item) => {
        init[item.id] = { enabled: true, qty: item.qty, price: item.price };
      });
    });
    return init;
  });

  const [salary, setSalary] = useState(() => loadSaved()?.salary ?? 35000);
  const [expandedCat, setExpandedCat] = useState<string | null>();
  const [customItems, setCustomItems] = useState<Record<string, BudgetItem[]>>(
    () => loadSaved()?.customItems ?? {}
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, salary, customItems }));
  }, [items, salary, customItems]);

  const addItem = useCallback((catKey: string, item: { name: string; price: number; qty: number; unit: string }) => {
    const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const newItem: BudgetItem = { id, name: item.name, unit: item.unit, qty: item.qty, price: item.price, note: "Custom item" };
    setCustomItems((prev) => ({ ...prev, [catKey]: [...(prev[catKey] || []), newItem] }));
    setItems((prev) => ({ ...prev, [id]: { enabled: true, qty: item.qty, price: item.price } }));
  }, []);

  const removeItem = useCallback((catKey: string, itemId: string) => {
    setCustomItems((prev) => ({ ...prev, [catKey]: (prev[catKey] || []).filter((i) => i.id !== itemId) }));
    setItems((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }, []);

  const toggleItem = (id: string, val: boolean) => setItems((p) => ({ ...p, [id]: { ...p[id], enabled: val } }));
  const setQty = (id: string, qty: number) => setItems((p) => ({ ...p, [id]: { ...p[id], qty } }));
  const setPrice = (id: string, price: number) => setItems((p) => ({ ...p, [id]: { ...p[id], price } }));

  const catTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    Object.entries(CATEGORIES).forEach(([catKey, cat]) => {
      const staticTotal = cat.items.reduce((sum, item) => {
        const s = items[item.id];
        return sum + (s.enabled ? s.qty * s.price : 0);
      }, 0);
      const customTotal = (customItems[catKey] || []).reduce((sum, item) => {
        const s = items[item.id];
        return sum + (s?.enabled ? s.qty * s.price : 0);
      }, 0);
      totals[catKey] = staticTotal + customTotal;
    });
    return totals;
  }, [items, customItems]);

  const grandTotal = Object.values(catTotals).reduce((a, b) => a + b, 0);
  const remaining = salary - grandTotal;
  useMemo(() => {
    const s = items;
    const proteinKg =
        (s.chicken_breast?.enabled ? s.chicken_breast.qty * 0.31 : 0) +
        (s.beef_lean?.enabled ? s.beef_lean.qty * 0.26 : 0) +
        (s.fish?.enabled ? s.fish.qty * 0.20 : 0) +
        (s.eggs?.enabled ? s.eggs.qty * 30 * 0.006 : 0) +
        (s.greek_yogurt?.enabled ? s.greek_yogurt.qty * 0.01 : 0) +
        (s.whey?.enabled ? s.whey.qty * 2.2 * 0.8 : 0);
    const dailyProteinG = (proteinKg * 1000) / 30;
    return { dailyProteinG: Math.round(dailyProteinG) };
  }, [items]);

  return (
    <div className={styles.root}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      <div className={styles.container}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Monthly Budget Planner</h1>
          <p className={styles.subtitle}>
            Family of 2 · Zone Diet · CrossFit 5x/week · Prices in EGP (Mar 2026)
          </p>
        </div>

        <SummaryCards
          grandTotal={grandTotal}
          remaining={remaining}
          salary={salary}
          onSalaryChange={setSalary}
        />

        <SpendingBar
          categories={CATEGORIES}
          catTotals={catTotals}
          grandTotal={grandTotal}
        />

        {Object.entries(CATEGORIES).map(([catKey, cat]) => (
          <CategorySection
            key={catKey}
            catKey={catKey}
            category={cat}
            catTotal={catTotals[catKey]}
            isExpanded={expandedCat === catKey}
            onToggleExpand={() => setExpandedCat(expandedCat === catKey ? null : catKey)}
            items={items}
            onToggleItem={toggleItem}
            onSetQty={setQty}
            onSetPrice={setPrice}
            customItems={customItems[catKey] || []}
            onAddItem={addItem}
            onRemoveItem={removeItem}
          />
        ))}

        <Footer />
      </div>
    </div>
  );
}
