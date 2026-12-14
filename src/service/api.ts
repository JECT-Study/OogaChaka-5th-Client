import axios, { AxiosHeaders, type AxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/store/useAuthStore';

export type ApiResponse<T> = { data: T; status: number };
export type ApiEnvelope<T> = { code: string; message: string; data: T };
export type ApiError = { message: string; status: number };

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  ''
).replace(/\/+$/, '');

function getAccessToken(): string | null {
  const storeToken = useAuthStore.getState().accessToken;
  if (storeToken) return storeToken;

  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('accessToken');
    if (stored) return stored;
  }

  return process.env.NEXT_PUBLIC_DEV_ACCESS_TOKEN || null;
}

export function resolveApiAssetUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('/api/') && API_BASE_URL) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

export function serializeQueryParams(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          searchParams.append(key, String(item));
        }
      }
    } else {
      searchParams.append(key, String(value));
    }
  }
  return searchParams.toString();
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { Accept: 'application/json' },
  paramsSerializer: {
    serialize: serializeQueryParams,
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    const headers = AxiosHeaders.from(config.headers);
    if (!headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    config.headers = headers;
  }
  return config;
});

export async function fetchApi<T>(
  endpoint: string,
  options: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  const { data, status } = await api.request<T>({ ...options, url: endpoint });
  return { data, status };
}
