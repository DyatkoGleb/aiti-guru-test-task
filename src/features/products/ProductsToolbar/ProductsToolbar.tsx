import { memo } from 'react';
import type { FC } from 'react';
import type { ProductsToolbarProps } from './types';
import { PlusCircleIcon, RefreshIcon } from '@/shared/ui/icons';

const ProductsToolbarComponent: FC<ProductsToolbarProps> = ({ onRefresh, onAdd, isRefreshing }) => {
  return (
    <div className="flex justify-between items-center mb-3.5">
      <h2 className="m-0 text-xl font-bold text-[#333] leading-none">Все позиции</h2>
      <div className="flex gap-2">
        <button
          type="button"
          className="w-[42px] h-[42px] rounded-lg border border-[#ececeb] bg-white grid place-items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Обновить"
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Обновить список"
        >
          <RefreshIcon />
        </button>
        <button
          type="button"
          className="h-[42px] border-0 rounded-md bg-primary text-[#ebf3ea] font-semibold text-sm py-2.5 px-5 flex items-center gap-4 font-cairo leading-none cursor-pointer"
          onClick={onAdd}
        >
          <PlusCircleIcon />
          Добавить
        </button>
      </div>
    </div>
  );
};

export const ProductsToolbar = memo(ProductsToolbarComponent);
