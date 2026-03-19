import { AddProductForm } from '@/features/products/AddProductForm/AddProductForm';
import { ProductsTable } from '@/features/products/ProductsTable/ProductsTable';
import { ProductsToolbar } from '@/features/products/ProductsToolbar/ProductsToolbar';
import { PaginationBar } from '@/features/products/PaginationBar/PaginationBar';
import { Toast } from '@/shared/ui/Toast/Toast';
import { SearchIcon } from '@/shared/ui/icons';
import { useProductsPageModel } from './model/useProductsPageModel';

export function ProductsPage() {
  const {
    PAGE_SIZE,
    hasData,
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
    isRefreshing,
    totalCount,
    page,
    setPage,
    handleSort,
    toggleSelection,
    toggleSelectionAll,
    onDots,
    handleAddProduct,
    handleRefresh,
    toastMessage,
    hideToast,
    openAddModal,
  } = useProductsPageModel();

  return (
    <div className="max-w-[1920px] w-full min-h-[824px] mx-auto font-cairo box-border">
      <header className="h-[105px] bg-white rounded-[10px] mb-7.5">
        <div className="max-w-[1920px] w-full h-[100px] mx-auto grid items-center py-0 px-[30px] box-border grid-cols-[1fr_minmax(0,1023px)_1fr]">
          <h1 className="m-0 text-2xl font-bold text-[#202020] justify-self-start">Товары</h1>
          <label
            className="max-w-[1023px] w-full bg-[#f3f3f3] rounded-lg h-12 py-3 px-5 flex items-center gap-2 justify-self-center"
            aria-label="Найти"
          >
            <SearchIcon className="w-6 h-6 fill-none stroke-[#999] stroke-linecap-round stroke-linejoin-round" />
            <input
              type="text"
              placeholder="Найти..."
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="border-0 outline-0 bg-transparent w-full text-[#999] font-normal text-sm leading-[1.1] font-sans"
            />
          </label>
        </div>
      </header>

      <main className="max-w-[1920px] mx-auto box-border">
        <section className="bg-white rounded-xl min-h-[669px] p-[30px] pb-[37px] box-border w-full overflow-hidden">
          <ProductsToolbar
            onRefresh={handleRefresh}
            onAdd={openAddModal}
            isRefreshing={isRefreshing}
          />

          <div className="overflow-hidden w-full min-w-0">
            {isLoading && (
              <div className="p-6 text-center">
                <div className="w-8 h-8 mx-auto rounded-full border-[3px] border-[#e2e2e2] border-t-primary animate-[spin_0.8s_linear_infinite]" />
                <p className="mt-2 text-[#666]">Загрузка...</p>
              </div>
            )}
            {isError && (
              <div style={{ padding: 24, color: '#c00' }}>
                Ошибка: {error instanceof Error ? error.message : 'Не удалось загрузить товары'}
              </div>
            )}
            {!isLoading && !isError && (
              <ProductsTable
                products={paginatedProducts}
                selectedIds={selectedIds}
                sortKey={sortKey}
                sortOrder={sortOrder}
                onSort={handleSort}
                onToggleSelection={toggleSelection}
                onToggleSelectionAll={toggleSelectionAll}
                onDots={onDots}
              />
            )}
          </div>

          {hasData && (
            <PaginationBar
              page={page}
              pageSize={PAGE_SIZE}
              total={totalCount}
              onPageChange={setPage}
            />
          )}
        </section>
      </main>

      {modalOpen && <AddProductForm onAdd={handleAddProduct} onClose={() => setModalOpen(false)} />}
      {toastMessage && <Toast message={toastMessage} onClose={hideToast} />}
    </div>
  );
}
