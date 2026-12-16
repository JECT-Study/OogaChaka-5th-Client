import axios, { type AxiosRequestConfig } from 'axios';
import { installAuthInterceptors } from './auth/authInterceptors';

export type ApiResponse<T> = { data: T; status: number };
export type ApiEnvelope<T> = { code: string; message: string; data: T };
export type ApiError = { message: string; status: number };

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  ''
).replace(/\/+$/, '');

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
  // 인증은 Bearer 헤더로 처리하며, 서버 CORS가 Allow-Credentials를 내려주지 않아 쿠키 전송을 끈다.
  withCredentials: false,
  headers: { Accept: 'application/json' },
  paramsSerializer: {
    serialize: serializeQueryParams,
  },
});

installAuthInterceptors(api);

export async function fetchApi<T>(
  endpoint: string,
  options: AxiosRequestConfig = {},
): Promise<ApiResponse<T>> {
  const { data, status } = await api.request<T>({ ...options, url: endpoint });
  return { data, status };
}
