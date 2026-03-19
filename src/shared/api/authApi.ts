import { apiRequest } from './base';
import type { AuthResponse } from '@/entities/auth/model/types';

export async function login(username: string, password: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}
