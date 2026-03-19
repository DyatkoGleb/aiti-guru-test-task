import type { Product } from '@/entities/product/model/types';

export type AddProductPayload = Omit<Product, 'id'> & { id?: number };
export type AddProductHandler = (product: AddProductPayload) => void;

export interface AddProductFormProps {
  /** Обработчик добавления нового товара */
  onAdd: AddProductHandler;
  /** Обработчик закрытия модального окна */
  onClose: () => void;
}
