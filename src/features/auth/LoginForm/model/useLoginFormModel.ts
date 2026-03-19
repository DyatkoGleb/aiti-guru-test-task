import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/entities/auth/model/authStore';
import { login } from '@/shared/api/authApi';

const initial = { username: '', password: '' };

export function useLoginFormModel() {
  const [username, setUsername] = useState(initial.username);
  const [password, setPassword] = useState(initial.password);
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);

      const user = username.trim();
      const pass = password;
      if (!user || !pass) {
        setError('Заполните логин и пароль');
        return;
      }

      setIsSubmitting(true);
      try {
        const res = await login(user, pass);
        setAuth(res.accessToken, remember);
        navigate('/products');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка входа');
      } finally {
        setIsSubmitting(false);
      }
    },
    [username, password, remember, setAuth, navigate],
  );

  const clearLogin = useCallback(() => setUsername(''), []);

  return {
    username,
    setUsername,
    password,
    setPassword,
    remember,
    setRemember,
    showPassword,
    setShowPassword,
    error,
    isSubmitting,
    handleSubmit,
    clearLogin,
  };
}
