import { useState, useCallback, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Product, ProductsResponse } from '@/entities/product/model/types';
import type { SortKey, SortOrder } from '@/features/products/ProductsTable/types';
import { fetchProducts, searchProducts } from '@/shared/api/productsApi';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useToastStore } from '@/shared/lib/toastStore';
import type { AddProductPayload } from '@/features/products/AddProductForm/types';

const PAGE_SIZE = 20;

export function useProductsPageModel() {
  const [searchInput, setSearchInput] = useState('');

  const debouncedSearch = useDebouncedValue(searchInput, 400);
  const isSearchMode = Boolean(debouncedSearch.trim());
  const normalizedSearch = debouncedSearch.trim().toLowerCase();

  const [sort, setSort] = useState<{ key: SortKey | null; order: SortOrder }>({
    key: null,
    order: 'asc',
  });
  const sortKey = sort.key;
  const sortOrder = sort.order;

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const [modalOpen, setModalOpen] = useState(false);
  const [localProducts, setLocalProducts] = useState<Product[]>([]);

  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, refetch, isRefetching } = useQuery<
    ProductsResponse,
    Error
  >({
    queryKey: isSearchMode
      ? ['products-search', debouncedSearch]
      : ['products', page, sortKey, sortOrder],
    queryFn: async () => {
      if (isSearchMode) {
        return searchProducts(debouncedSearch);
      }

      return fetchProducts({
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
        sortBy: sortKey ?? undefined,
        order: sortKey ? sortOrder : undefined,
      });
    },
  });

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const localProductsFiltered = useMemo(() => {
    if (!isSearchMode) return localProducts;

    return localProducts.filter((p) => {
      const title = p.title.toLowerCase();
      const brand = p.brand.toLowerCase();
      const sku = p.sku.toLowerCase();
      const category = p.category.toLowerCase();
      return (
        title.includes(normalizedSearch) ||
        brand.includes(normalizedSearch) ||
        sku.includes(normalizedSearch) ||
        category.includes(normalizedSearch)
      );
    });
  }, [isSearchMode, localProducts, normalizedSearch]);

  const products = useMemo(() => {
    const fromApi = data?.products ?? [];
    const merged = [...localProductsFiltered];
    const mergedIds = new Set(merged.map((m) => m.id));

    for (const p of fromApi) {
      if (!mergedIds.has(p.id)) {
        merged.push(p);
        mergedIds.add(p.id);
      }
    }

    return merged;
  }, [data?.products, localProductsFiltered]);

  const sortedProducts = useMemo(() => {
    if (isSearchMode) {
      if (!sortKey) return products;

      const ord = sortOrder === 'asc' ? 1 : -1;
      return [...products].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (sortKey === 'title' || sortKey === 'brand' || sortKey === 'sku') {
          const aStr = typeof aVal === 'string' ? aVal : '';
          const bStr = typeof bVal === 'string' ? bVal : '';
          return ord * aStr.localeCompare(bStr);
        }

        const aNum = typeof aVal === 'number' ? aVal : 0;
        const bNum = typeof bVal === 'number' ? bVal : 0;
        return ord * (aNum - bNum);
      });
    }

    return products;
  }, [products, sortKey, sortOrder, isSearchMode]);

  const totalCount = useMemo(() => {
    const apiTotal = data?.total ?? 0;
    return apiTotal + localProductsFiltered.length;
  }, [data?.total, localProductsFiltered.length]);

  const paginatedProducts = useMemo(() => {
    if (isSearchMode) {
      const start = (page - 1) * PAGE_SIZE;
      return sortedProducts.slice(start, start + PAGE_SIZE);
    }

    return sortedProducts;
  }, [sortedProducts, page, isSearchMode]);

  const handleSort = useCallback(
    (key: SortKey) => {
      setSort((prev) =>
        prev.key === key
          ? { key, order: prev.order === 'asc' ? 'desc' : 'asc' }
          : { key, order: 'asc' },
      );
    },
    [setSort],
  );

  const handleAddProduct = useCallback((p: AddProductPayload) => {
    const newProduct: Product = {
      ...p,
      id: p.id ?? -Date.now(),
      category: p.category || '',
      rating: p.rating ?? 0,
      stock: p.stock ?? 0,
      isLocal: true,
    };

    setLocalProducts((prev) => [newProduct, ...prev]);
  }, []);

  const handleRefresh = useCallback(() => {
    setSort({ key: null, order: 'asc' });
    setSelectedIds(new Set());
    refetch();
  }, [refetch]);

  const toggleSelection = useCallback((id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectionAll = useCallback((ids: number[]) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      const allSelected = ids.length > 0 && ids.every((productId) => next.has(productId));

      if (allSelected) {
        for (const productId of ids) next.delete(productId);
      } else {
        for (const productId of ids) next.add(productId);
      }

      return next;
    });
  }, []);

  const toastMessage = useToastStore((s) => s.message);
  const hideToast = useToastStore((s) => s.hide);

  const handleDots = useCallback(() => {}, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchInput(value);
  }, []);

  const openAddModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  return {
    PAGE_SIZE,
    hasData: data != null,
    searchInput,
    handleSearchChange,
    sortKey,
    sortOrder,
    selectedIds,
    modalOpen,
    setModalOpen,
    paginatedProducts,
    isLoading,
    isError,
    error,
    isRefreshing: isRefetching,
    totalCount,
    page,
    setPage,
    handleSort,
    toggleSelection,
    toggleSelectionAll,
    onDots: handleDots,
    handleAddProduct,
    handleRefresh,
    toastMessage,
    hideToast,
    openAddModal,
  };
}
