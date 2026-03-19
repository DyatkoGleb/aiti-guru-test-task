import type { Product } from '@/entities/product/model/types';

export type SortKey = 'title' | 'brand' | 'sku' | 'rating' | 'price' | 'stock';
export type SortOrder = 'asc' | 'desc';

export type SortHandler = (key: SortKey) => void;
export type ToggleSelectionHandler = (id: number) => void;
export type DotsHandler = () => void;

export interface SortIndicatorProps {
  /** Активен ли текущий индикатор сортировки */
  active: boolean;
  /** Порядок сортировки ('asc' | 'desc') */
  order: SortOrder;
}

export interface TableHeadProps {
  /** Ключ сортировки */
  sortKey: SortKey | null;
  /** Порядок сортировки */
  sortOrder: SortOrder;
  /** Обработчик изменения сортировки */
  onSort: SortHandler;
  /** Флаг: выбраны ли все товары на текущей странице */
  allSelected: boolean;
  /** Переключение выбора всех товаров на текущей странице */
  onToggleAll: () => void;
}

export interface ProductsTableProps {
  /** Список товаров */
  products: Product[];
  /** Список id выбранных товаров */
  selectedIds: Set<number>;
  /** Ключ сортировки */
  sortKey: SortKey | null;
  /** Порядок сортировки */
  sortOrder: SortOrder;
  /** Обработчик сортировки */
  onSort: SortHandler;
  /** Переключение выбора по id */
  onToggleSelection: ToggleSelectionHandler;
  /** Переключение выбора для списка id (обычно - видимые товары) */
  onToggleSelectionAll: (ids: number[]) => void;
  /** Обработчик открытия меню действий (dots) */
  onDots: DotsHandler;
}
