import { useEffect } from 'react';
import type { FC } from 'react';
import type { ToastProps } from './types';

export const Toast: FC<ToastProps> = ({ message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  return (
    <div
      className="toast"
      role="alert"
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '12px 24px',
        borderRadius: 8,
        background: '#232323',
        color: '#fff',
        fontSize: 14,
        fontWeight: 500,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 10000,
      }}
    >
      {message}
    </div>
  );
};
