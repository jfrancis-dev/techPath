import { request } from './http';

export interface AuthRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  token: string;
  id: number;
  email: string;
  firstName: string;
}

function authenticate(path: string, details: AuthRequest) {
  return request<AuthResponse>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  });
}

export const authApi = {
  login(credentials: Pick<AuthRequest, 'email' | 'password'>) {
    return authenticate('/api/auth/login', credentials);
  },

  register(details: AuthRequest) {
    return authenticate('/api/auth/register', details);
  },
};
