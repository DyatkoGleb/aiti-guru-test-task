import { apiRequest } from './base';
import type { ProductsResponse } from '@/entities/product/model/types';

const DEFAULT_LIMIT = 20;

export interface FetchProductsParams {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export async function fetchProducts(params: FetchProductsParams = {}): Promise<ProductsResponse> {
  const search = new URLSearchParams();
  search.set('limit', String(params.limit ?? DEFAULT_LIMIT));
  if (params.skip != null) search.set('skip', String(params.skip));
  if (params.sortBy) search.set('sortBy', params.sortBy);
  if (params.order) search.set('order', params.order);
  const qs = search.toString();
  return apiRequest<ProductsResponse>(`/products?${qs}`);
}

export async function searchProducts(q: string): Promise<ProductsResponse> {
  const query = q.trim();
  if (!query) return fetchProducts({ limit: 30 });

  return apiRequest<ProductsResponse>(`/products/search?q=${encodeURIComponent(query)}`);
}
