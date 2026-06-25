import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { config } from '@core/config';
import Cookies from 'js-cookie';

const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((reqConfig: InternalAxiosRequestConfig) => {
  const token = Cookies.get('accessToken');
  if (token) {
    reqConfig.headers.Authorization = `Bearer ${token}`;
  }
  return reqConfig;
});

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    const axiosError = error as { response?: { status?: number; data?: Record<string, unknown> } };
    const status = axiosError.response?.status;
    const message = axiosError.response?.data?.message;

    if (status === 401 && typeof window !== 'undefined' && !window.location.pathname.includes('admin/login')) {
      window.location.href = '/admin/login';
    }

    if (Array.isArray(message) && message.length > 0) {
      return Promise.reject(new Error(message[0]));
    }
    if (typeof message === 'string') {
      return Promise.reject(new Error(message));
    }

    return Promise.reject(new Error(status ? `HTTP Error ${status}` : 'Lỗi kết nối mạng'));
  },
);

export default apiClient;