export type PageChangeHandler = (page: number) => void;

export interface PaginationBarProps {
  /** Текущая страница (1-based) */
  page: number;
  /** Размер страницы */
  pageSize: number;
  /** Всего записей */
  total: number;
  /** Максимум кнопок страниц по бокам от текущей */
  maxVisiblePages?: number;
  /** Обработчик изменения страницы */
  onPageChange: PageChangeHandler;
}
