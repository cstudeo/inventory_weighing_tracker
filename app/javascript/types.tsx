export interface Product {
  id: number;
  category: string;
  date: string;
  product_id: string;
  unit: string;
  weight: number;
  weight_in_kg: number;
}

export interface StartingDate {
  started_date: string;
  created_at: string;
}

export interface Sums {
  [category: string]: number;
}

export interface TransformedArray {
  key: string;
  value: number;
}

export interface ProductListProps {
  products: Product[];
  sums: Sums;
  startingDates: StartingDate[];
}

export interface CombinedProductsState {
  products: Product[];
  sums: Sums;
  startingDates: StartingDate[];
}
