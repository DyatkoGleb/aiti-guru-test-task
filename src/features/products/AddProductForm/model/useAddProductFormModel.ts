import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';
import { useToastStore } from '@/shared/lib/toastStore';
import type { AddProductFormProps, AddProductPayload } from '../types';

const initial = {
  title: '',
  price: '',
  brand: '',
  sku: '',
};

export function useAddProductFormModel({ onAdd, onClose }: AddProductFormProps) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const showToast = useToastStore((s) => s.show);

  const update = useCallback((field: keyof typeof initial, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      setError(null);

      const title = form.title.trim();
      const priceNum = Number.parseFloat(form.price.replace(/\s/g, '').replace(',', '.'));
      const brand = form.brand.trim();
      const sku = form.sku.trim();

      if (!title) {
        setError('Укажите наименование');
        return;
      }

      if (Number.isNaN(priceNum) || priceNum < 0) {
        setError('Укажите корректную цену');
        return;
      }

      if (!brand) {
        setError('Укажите вендора');
        return;
      }

      if (!sku) {
        setError('Укажите артикул');
        return;
      }

      const payload: AddProductPayload = {
        id: -Date.now(),
        title,
        price: priceNum,
        brand,
        sku,
        category: '',
        rating: 0,
        stock: 0,
        isLocal: true,
      };

      onAdd(payload);
      setForm(initial);
      showToast('Товар добавлен');
      onClose();
    },
    [form, onAdd, onClose, showToast],
  );

  return {
    form,
    error,
    update,
    handleSubmit,
  };
}
