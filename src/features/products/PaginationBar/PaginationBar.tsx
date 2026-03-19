import { memo } from 'react';
import type { FC } from 'react';
import type { PaginationBarProps } from './types';

const PaginationBarComponent: FC<PaginationBarProps> = ({
  page,
  pageSize,
  total,
  maxVisiblePages = 5,
  onPageChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const pageNumbers: number[] = [];
  let from = Math.max(1, page - Math.floor(maxVisiblePages / 2));
  const to = Math.min(totalPages, from + maxVisiblePages - 1);
  if (to - from + 1 < maxVisiblePages) from = Math.max(1, to - maxVisiblePages + 1);
  for (let i = from; i <= to; i++) pageNumbers.push(i);

  const paginationButtonBase =
    'w-[30px] h-[30px] rounded border border-[#ececeb] bg-transparent text-gray-label font-normal text-sm font-cairo leading-[1] cursor-pointer hover:bg-[rgba(121,127,234,0.08)]';

  const paginationEdgeButtonBase =
    'w-5 h-5 rounded border-0 bg-transparent text-gray-label font-normal text-sm font-cairo leading-[1] cursor-pointer hover:bg-[rgba(121,127,234,0.08)]';

  return (
    <div className="pt-10">
      <div className="flex items-center justify-between py-[11px]">
        <p
          className="m-0 text-[#333] font-normal text-lg leading-[1]"
          style={{ fontFamily: 'Roboto, sans-serif' }}
        >
          Показано {total === 0 ? 0 : start}-{end} из {total}
        </p>
        <nav className="flex items-center gap-2" aria-label="Pagination">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Предыдущая"
            className={`${paginationEdgeButtonBase} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ‹
          </button>
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`${paginationButtonBase} disabled:opacity-50 disabled:cursor-not-allowed ${
                n === page
                  ? '!bg-[#797fea] !text-white !border-0 shadow-[0_20px_43.75px_rgba(0,0,0,0.12)] hover:!bg-[#797fea]'
                  : ''
              }`}
              onClick={() => onPageChange(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            aria-label="Следующая"
            className={`${paginationEdgeButtonBase} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ›
          </button>
        </nav>
      </div>
    </div>
  );
};

export const PaginationBar = memo(PaginationBarComponent);
