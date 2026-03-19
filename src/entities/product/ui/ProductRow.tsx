import { PlusIcon } from '@/shared/ui/icons';
import { formatPrice } from '@/shared/utils/formatPrice';
import { SelectionIndicator } from '@/shared/ui/SelectionIndicator/SelectionIndicator';
import { memo } from 'react';
import type { FC } from 'react';
import type { ProductRowProps } from './types';

const RATING_LOW = 3.5;

const ProductRowComponent: FC<ProductRowProps> = ({ product, isSelected, onSelect, onDots }) => {
  const ratingLow = product.rating < RATING_LOW;
  const displayRating = product.rating ? `${product.rating}/5` : '—';
  const stockValue =
    typeof product.stock === 'number' && Number.isFinite(product.stock) ? product.stock : null;
  const clampedStock = stockValue == null ? null : Math.max(0, Math.min(100, stockValue));
  const filledStockBars =
    clampedStock == null ? 0 : clampedStock <= 33 ? 1 : clampedStock <= 66 ? 2 : 3;
  const priceStr = formatPrice(product.price);
  const [priceIntPart, priceFractionPart] = priceStr.split(',');
  const gridCols =
    'grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]';
  const openSansStyle = { fontFamily: '"Open Sans", sans-serif' } as const;
  const monoStyle = { fontFamily: '"Roboto Mono", monospace' } as const;

  return (
    <article
      className={`row h-[71px] border-b border-gray-border py-0 px-[18px] border-l-[3px] ${
        isSelected ? 'border-l-[#3c538e]' : 'border-l-transparent'
      } grid items-center gap-x-4 min-w-0 ${gridCols} cursor-pointer`}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(product.id)}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        onSelect(product.id);
      }}
    >
      <div
        className="row-name min-w-0 gap-[18px] flex items-center text-black text-[16px] leading-[1]"
        style={openSansStyle}
      >
        <SelectionIndicator active={isSelected} />
        <span className="photo w-12 h-12 rounded-lg bg-[#c4c4c4] border border-[#ececeb] shrink-0" />
        <div className="min-w-0 flex flex-col gap-2.5 overflow-hidden">
          <b className="text-[#222] text-base font-bold leading-none overflow-hidden truncate">
            {product.title}
          </b>
          <em className="text-gray-label text-sm not-italic leading-none overflow-hidden text-ellipsis whitespace-nowrap">
            {product.category || '—'}
          </em>
        </div>
      </div>
      <span
        className="min-w-0 text-center text-black overflow-hidden text-[16px] leading-[1] truncate font-bold"
        style={openSansStyle}
      >
        {product.brand}
      </span>
      <span
        className="min-w-0 text-center text-black overflow-hidden text-[16px] leading-[1] truncate"
        style={openSansStyle}
      >
        {product.sku}
      </span>
      <span
        className={`min-w-0 text-center overflow-hidden text-[16px] leading-[1] truncate ${
          ratingLow ? 'text-red-600' : 'text-black'
        }`}
        style={openSansStyle}
      >
        {displayRating}
      </span>
      <span
        className="min-w-0 text-center overflow-hidden leading-tight truncate"
        style={monoStyle}
      >
        <span className="text-[#222]">{priceIntPart}</span>
        {priceFractionPart != null ? (
          <>
            <span className="text-[#222]">,</span>
            <span className="text-[#999999]">{priceFractionPart}</span>
          </>
        ) : null}
      </span>
      <div
        className="min-w-0 text-center flex items-center justify-center overflow-hidden"
        style={openSansStyle}
        aria-label={
          stockValue == null
            ? 'Количество: неизвестно'
            : `Количество: ${Math.round(clampedStock ?? stockValue)}`
        }
      >
        <div className="flex items-center justify-center gap-[2px]">
          {Array.from({ length: 3 }).map((_, i) => {
            const filled = i < filledStockBars;
            return (
              <span
                key={i}
                className={`block w-[6px] h-[20px] rounded-[3px] ${
                  filled ? 'bg-[#949494]' : 'bg-[#d8d8d8] border border-[#ececeb]'
                }`}
              />
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-center gap-8 shrink-0">
        <button
          type="button"
          className="flex justify-center w-[52px] h-[27px] border-2 border-transparent rounded-[23px] bg-primary text-white text-xl leading-none cursor-pointer hover:brightness-[1.05]"
          aria-label="Добавить"
          onClick={(e) => e.stopPropagation()}
        >
          <PlusIcon />
        </button>
        <button
          type="button"
          className="w-[26px] h-[26px] rounded-full border border-[#ececeb] bg-transparent text-black cursor-pointer hover:bg-[rgba(36,46,219,0.08)] grid place-items-center text-[26px] leading-none"
          aria-label="Ещё"
          onClick={(e) => {
            e.stopPropagation();
            onDots();
          }}
        >
          ⋯
        </button>
      </div>
    </article>
  );
};

export const ProductRow = memo(ProductRowComponent);
