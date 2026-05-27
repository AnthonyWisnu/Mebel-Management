export type SalesProductOption = {
  default_unit_price: number;
  id: string;
  name: string;
};

export type SalesCustomerOption = {
  id: string;
  name: string;
};

export type SalesFormItem = {
  client_key?: string;
  custom_description: string;
  product_id: string;
  product_name: string;
  qty: number;
  total_order_cost: number;
  unit_price: number;
};

export type SalesFormInitialValue = {
  customer_id: string;
  items: SalesFormItem[];
  notes: string | null;
  order_number: string;
  order_status: string;
  sale_date: string;
};
