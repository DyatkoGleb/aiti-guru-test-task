import type { ReactNode } from 'react';

export interface RequireAuthProps {
  /** Контент, который показывается только авторизованному пользователю */
  children: ReactNode;
}
