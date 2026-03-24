import { useState } from "react";
import styles from "./AddItemModal.module.css";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: { name: string; price: number; qty: number; unit: string }) => void;
}

export default function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("1");
  const [unit, setUnit] = useState("/mo");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(price);
    const q = parseFloat(qty);
    if (!name.trim() || isNaN(p) || p < 0 || isNaN(q) || q <= 0) return;
    onAdd({ name: name.trim(), price: p, qty: q, unit });
    setName("");
    setPrice("");
    setQty("1");
    setUnit("/mo");
    onClose();
  };

  const canSubmit = name.trim() && price && !isNaN(parseFloat(price)) && qty && !isNaN(parseFloat(qty));

  return (
    <div className={styles.overlay} onClick={onClose}>
      <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3 className={styles.title}>Add Custom Item</h3>

        <div className={styles.field}>
          <label className={styles.label}>Name</label>
          <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Protein bars" autoFocus />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label}>Price (EGP)</label>
            <input className={styles.input} type="number" min="0" step="any" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Qty</label>
            <input className={styles.input} type="number" min="0.1" step="any" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="1" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Unit</label>
            <input className={styles.input} value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="/mo" />
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button type="submit" className={styles.addBtn} disabled={!canSubmit}>Add Item</button>
        </div>
      </form>
    </div>
  );
}
