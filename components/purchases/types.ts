export type PurchaseCategoryOption = {
  id: string;
  name: string;
};

export type PurchaseSupplierOption = {
  id: string;
  name: string;
};

export type PurchaseFormItem = {
  category_id: string;
  client_key?: string;
  item_name: string;
  notes: string;
  qty: number;
  unit_price: number;
};

export type PurchaseFormInitialValue = {
  items: PurchaseFormItem[];
  notes: string | null;
  payment_method: string;
  purchase_date: string;
  purchase_number: string;
  supplier_id: string | null;
};
