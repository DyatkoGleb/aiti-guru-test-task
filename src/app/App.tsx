import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '@/entities/auth/model/authStore';
import { AuthPage } from '@/pages/AuthPage/AuthPage';
import { ProductsPage } from '@/pages/ProductsPage/ProductsPage';
import '@/app/styles.css';
import type { FC } from 'react';
import type { RequireAuthProps } from './types';

function BodyClass() {
  const location = useLocation();
  useEffect(() => {
    document.body.className = location.pathname === '/products' ? 'bg-[#f6f6f6]' : 'bg-[#f9f9f9]';
    return () => {
      document.body.className = '';
    };
  }, [location.pathname]);
  return null;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

const RequireAuth: FC<RequireAuthProps> = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  const initFromStorage = useAuthStore((s) => s.initFromStorage);

  useEffect(() => {
    initFromStorage();
  }, [initFromStorage]);

  if (token == null || token === '') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route
        path="/products"
        element={
          <RequireAuth>
            <ProductsPage />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <BodyClass />
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
