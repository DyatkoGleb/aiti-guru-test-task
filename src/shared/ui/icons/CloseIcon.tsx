import type { IconProps } from './types';

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" className={className}>
      <path
        d="M2 2L10 10M10 2L2 10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
