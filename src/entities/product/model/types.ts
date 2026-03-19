/** Модель товара из DummyJSON + локально добавленные */
export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  brand: string;
  sku: string;
  stock?: number;
  thumbnail?: string;
  /** Локальный флаг — добавлен через форму (не с API) */
  isLocal?: boolean;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
