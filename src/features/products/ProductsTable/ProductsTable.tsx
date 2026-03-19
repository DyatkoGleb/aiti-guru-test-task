import type { FC } from 'react';
import { ProductRow } from '@/entities/product/ui/ProductRow';
import { TableHead } from './TableHead';
import type { ProductsTableProps } from './types';

export const ProductsTable: FC<ProductsTableProps> = ({
  products,
  selectedIds,
  sortKey,
  sortOrder,
  onSort,
  onToggleSelection,
  onToggleSelectionAll,
  onDots,
}) => {
  const allSelected = products.length > 0 && products.every((p) => selectedIds.has(p.id));
  const visibleIds = products.map((p) => p.id);

  return (
    <>
      <TableHead
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={onSort}
        allSelected={allSelected}
        onToggleAll={() => onToggleSelectionAll(visibleIds)}
      />
      <div className="rows flex flex-col min-w-0">
        {products.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            isSelected={selectedIds.has(product.id)}
            onSelect={onToggleSelection}
            onDots={onDots}
          />
        ))}
      </div>
    </>
  );
};
