import apiClient from '@infrastructure/api/client';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    username: string;
    email: string;
    name: string;
    role: string;
  };
}

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/api/auth/login', credentials);
    return response.data;
  },

  async register(data: {
    username: string;
    email: string;
    password: string;
    name: string;
    phone?: string;
    address?: string;
  }): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/api/auth/register', data);
    return response.data;
  },

  async me(): Promise<AuthResponse['user']> {
    const response = await apiClient.get<{ user: AuthResponse['user'] }>('/api/auth/me');
    return response.data.user;
  },
};