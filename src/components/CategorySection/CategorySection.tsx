import { useState } from "react";
import type { BudgetItem, Category, ItemState } from "../../types";
import { EGP } from "../../data/categories";
import Toggle from "../Toggle/Toggle";
import QtyControl from "../QtyControl/QtyControl";
import AddItemModal from "../AddItemModal/AddItemModal";
import styles from "./CategorySection.module.css";

interface CategorySectionProps {
  catKey: string;
  category: Category;
  catTotal: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  items: Record<string, ItemState>;
  onToggleItem: (id: string, val: boolean) => void;
  onSetQty: (id: string, qty: number) => void;
  onSetPrice: (id: string, price: number) => void;
  customItems?: BudgetItem[];
  onAddItem?: (catKey: string, item: { name: string; price: number; qty: number; unit: string }) => void;
  onRemoveItem?: (catKey: string, itemId: string) => void;
}

function ItemRow({ item, state: s, onToggle, onSetQty, onSetPrice, lineTotal }: {
  item: import("../../types").BudgetItem;
  state: ItemState;
  onToggle: (v: boolean) => void;
  onSetQty: (v: number) => void;
  onSetPrice: (v: number) => void;
  lineTotal: number;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const startEdit = () => {
    if (!s.enabled) return;
    setDraft(String(s.price));
    setEditing(true);
  };

  const commitEdit = () => {
    const val = parseFloat(draft);
    if (!isNaN(val) && val >= 0) onSetPrice(val);
    setEditing(false);
  };

  return (
    <div className={styles.itemRow} style={{ opacity: s.enabled ? 1 : 0.4 }}>
      <Toggle checked={s.enabled} onChange={onToggle} />
      <div className={styles.itemInfo}>
        <div className={styles.itemName}>
          {item.name}
          {s.enabled && (
            editing ? (
              <input
                className={styles.priceInput}
                type="number"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={(e) => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditing(false); }}
                autoFocus
              />
            ) : (
              <span className={styles.priceTag} onClick={startEdit} title="Click to edit price">
                {EGP(s.price)}/{item.unit}
              </span>
            )
          )}
        </div>
        <div className={styles.itemNote}>{item.note}</div>
      </div>
      {s.enabled && (
        <QtyControl value={s.qty} onChange={onSetQty} step={item.qty >= 5 ? 1 : 0.5} />
      )}
      <div className={styles.itemTotal} style={{ color: s.enabled ? "#e2e8f0" : "#475569" }}>
        {EGP(lineTotal)}
      </div>
    </div>
  );
}

export default function CategorySection({
  catKey,
  category,
  catTotal,
  isExpanded,
  onToggleExpand,
  items,
  onToggleItem,
  onSetQty,
  onSetPrice,
  customItems = [],
  onAddItem,
  onRemoveItem,
}: CategorySectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const totalItemCount = category.items.length + customItems.length;

  return (
    <div
      className={styles.section}
      style={{ border: `1px solid ${isExpanded ? category.color + "44" : "#334155"}` }}
    >
      <button onClick={onToggleExpand} className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.icon}>{category.icon}</span>
          <div>
            <div className={styles.label}>{category.label}</div>
            <div className={styles.description}>{category.description}</div>
          </div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.total} style={{ color: category.color }}>{EGP(catTotal)}</div>
          <div className={styles.itemCount}>{isExpanded ? "▲" : "▼"} {totalItemCount} items</div>
        </div>
      </button>

      {isExpanded && (
        <div className={styles.itemList}>
          {category.items.map((item) => {
            const s = items[item.id];
            const lineTotal = s.enabled ? s.qty * s.price : 0;
            return (
              <ItemRow
                key={item.id}
                item={item}
                state={s}
                onToggle={(v) => onToggleItem(item.id, v)}
                onSetQty={(v) => onSetQty(item.id, v)}
                onSetPrice={(v) => onSetPrice(item.id, v)}
                lineTotal={lineTotal}
              />
            );
          })}
          {customItems.map((item) => {
            const s = items[item.id];
            if (!s) return null;
            const lineTotal = s.enabled ? s.qty * s.price : 0;
            return (
              <div key={item.id} className={styles.customItemWrapper}>
                <ItemRow
                  item={item}
                  state={s}
                  onToggle={(v) => onToggleItem(item.id, v)}
                  onSetQty={(v) => onSetQty(item.id, v)}
                  onSetPrice={(v) => onSetPrice(item.id, v)}
                  lineTotal={lineTotal}
                />
                {onRemoveItem && (
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemoveItem(catKey, item.id)}
                    title="Remove custom item"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
          {onAddItem && (
            <button
              className={styles.addItemBtn}
              style={{ color: category.color }}
              onClick={() => setModalOpen(true)}
            >
              + Add Item
            </button>
          )}
        </div>
      )}

      <AddItemModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={(item) => onAddItem?.(catKey, item)}
      />
    </div>
  );
}
