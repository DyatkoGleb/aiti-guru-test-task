import type { FC } from 'react';
import { memo } from 'react';
import type { SelectionIndicatorProps } from './types';

const SelectionIndicatorComponent: FC<SelectionIndicatorProps> = ({ active }) => {
  return (
    <span
      className={`box w-[22px] h-[22px] border rounded inline-block shrink-0 ${
        active ? 'bg-[#3c538e] border-[#3c538e]' : 'border-gray-label bg-transparent'
      }`}
    />
  );
};

export const SelectionIndicator = memo(SelectionIndicatorComponent);
