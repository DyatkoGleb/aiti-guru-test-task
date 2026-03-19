/**
 * Auth store (Zustand).
 * Выбор Zustand: для токена и «запомнить меня» достаточно простого глобального стейта
 * без кэша/инвалидации. React Query выбран для товаров (кэш, refetch, loading/error).
 */
import { create } from 'zustand';

const TOKEN_KEY = 'auth_token';

function getStorage(remember: boolean): Storage {
  return remember ? localStorage : sessionStorage;
}

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
}

interface AuthState {
  token: string | null;
  setAuth: (token: string, remember: boolean) => void;
  logout: () => void;
  initFromStorage: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: getStoredToken(),
  setAuth: (token, remember) => {
    const storage = getStorage(remember);
    storage.setItem(TOKEN_KEY, token);
    if (remember) sessionStorage.removeItem(TOKEN_KEY);
    else localStorage.removeItem(TOKEN_KEY);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    set({ token: null });
  },
  initFromStorage: () => set({ token: getStoredToken() }),
}));
