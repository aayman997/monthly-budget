export interface BudgetItem {
  id: string;
  name: string;
  unit: string;
  qty: number;
  price: number;
  note: string;
}

export interface Category {
  label: string;
  icon: string;
  color: string;
  description: string;
  items: BudgetItem[];
}

export interface ItemState {
  enabled: boolean;
  qty: number;
  price: number;
}
