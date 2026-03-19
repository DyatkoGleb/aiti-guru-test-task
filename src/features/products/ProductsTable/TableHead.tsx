import type { FC } from 'react';
import type { SortIndicatorProps, SortKey, TableHeadProps } from './types';
import { SelectionIndicator } from '@/shared/ui/SelectionIndicator/SelectionIndicator';

const SortIndicator: FC<SortIndicatorProps> = ({ active, order }) => {
  if (!active) return null;

  return (
    <span aria-hidden style={{ marginLeft: 4 }}>
      {order === 'asc' ? '↑' : '↓'}
    </span>
  );
};

export const TableHead: FC<TableHeadProps> = ({
  sortKey,
  sortOrder,
  onSort,
  allSelected,
  onToggleAll,
}) => {
  const titleClassName =
    'table-head-cell table-head-name table-sort min-w-0 text-center border-0 bg-transparent p-0 cursor-pointer text-gray-label text-base font-bold flex items-center gap-5 text-left hover:text-[#202020]';

  const sortButtonClassName =
    'table-head-cell table-sort min-w-0 text-center border-0 bg-transparent p-0 cursor-pointer text-gray-label text-base font-bold hover:text-[#202020]';

  const sortButtons: Array<{ key: Exclude<SortKey, 'title'>; label: string }> = [
    { key: 'brand', label: 'Вендор' },
    { key: 'sku', label: 'Артикул' },
    { key: 'rating', label: 'Оценка' },
    { key: 'price', label: 'Цена, ₽' },
    { key: 'stock', label: 'Количество' },
  ];

  return (
    <div className="table-head grid items-center gap-x-4 min-w-0 h-[73px] py-0 px-[18px] border-b border-gray-border grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] border-l-[3px] border-l-transparent">
      <button
        type="button"
        className={titleClassName}
        onClick={(e) => {
          const target = e.target as HTMLElement | null;
          const clickedCheckbox = Boolean(target?.closest('.box'));
          if (clickedCheckbox) return onToggleAll();
          onSort('title');
        }}
      >
        <SelectionIndicator active={allSelected} />
        <span>
          Наименование
          <SortIndicator active={sortKey === 'title'} order={sortOrder} />
        </span>
      </button>
      {sortButtons.map(({ key, label }) => (
        <button key={key} type="button" onClick={() => onSort(key)} className={sortButtonClassName}>
          {label}
          <SortIndicator active={sortKey === key} order={sortOrder} />
        </button>
      ))}
      <span
        className="table-head-cell table-head-actions min-w-0 text-center border-0 bg-transparent p-0 cursor-default text-gray-label text-base font-bold block"
        aria-hidden="true"
      />
    </div>
  );
};
