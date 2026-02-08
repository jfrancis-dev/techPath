import axios from 'axios';

/**
 * Robust environment variable handling.
 */
const getBaseUrl = () => {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_BACKEND_URL) {
    return import.meta.env.VITE_BACKEND_URL;
  }
  return 'http://localhost:8080';
};

const apiClient = axios.create({
  baseURL: `${getBaseUrl()}/api/auth`,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Updated AuthRequest to match the specific registration payload:
 * { email, password, firstName, lastName }
 */
export interface AuthRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  username?: string; 
}

export interface AuthResponse {
  token: string;
  id: number;
  email: string;
  firstName: string;
}

export const loginApi = {
  /**
   * Login request to /api/auth/login
   */
  login: async (credentials: Pick<AuthRequest, 'email' | 'password'>): Promise<AuthResponse> => {
    const payload = {
      email: credentials.email,
      password: credentials.password
    };
    const response = await apiClient.post<AuthResponse>('/login', payload);
    return response.data;
  },

  /**
   * Registration request to /api/auth/register
   * Payload matches: { email, password, firstName, lastName }
   */
  register: async (details: AuthRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/register', details);
    return response.data;
  },

  getStatus: async (): Promise<string> => {
    const response = await apiClient.get('/status');
    return response.data;
  }
};

export const authApi = loginApi;