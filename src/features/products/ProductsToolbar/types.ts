export interface ProductsToolbarProps {
  /** Обработчик обновления списка */
  onRefresh: () => void;
  /** Обработчик открытия формы добавления товара */
  onAdd: () => void;
  /** Идёт ли сейчас обновление (для блокировки/анимации) */
  isRefreshing: boolean;
}
