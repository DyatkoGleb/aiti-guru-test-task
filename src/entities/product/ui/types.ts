import type { Product } from '@/entities/product/model/types';

export interface ProductRowProps {
  /** Модель товара для отображения в строке */
  product: Product;
  /** Текущий флаг выбранности строки */
  isSelected: boolean;
  /** Обработчик выбора товара по его id */
  onSelect: (id: number) => void;
  /** Обработчик клика по кнопке dots (действия по товару) */
  onDots: () => void;
}
