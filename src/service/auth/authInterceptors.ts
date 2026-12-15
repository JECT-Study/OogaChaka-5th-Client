import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { tokenStore } from './tokenStore';
import type { ApiEnvelope, AuthTokens } from './types';

export const AUTH_LOST_EVENT = 'auth:lost';

const PUBLIC_PATH =
  /\/api\/v1\/auth\/(social-login|refresh|[^/]+\/authorize)\/?$|\/api\/v1\/families\/join\/?$/;

type RetryConfig = InternalAxiosRequestConfig & { _retried?: boolean };

let refreshing: Promise<string> | null = null;

function refreshAccessToken(baseURL: string) {
  refreshing ??= (async () => {
    const refreshToken = tokenStore.getRefresh();
    if (!refreshToken) throw new Error('refresh token missing');
    const { data } = await axios.post<ApiEnvelope<AuthTokens>>(
      `${baseURL}/api/v1/auth/refresh`,
      { refreshToken },
      { withCredentials: false },
    );
    tokenStore.set(data.data);
    return data.data.accessToken;
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

function notifyAuthLost() {
  tokenStore.clear();
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(AUTH_LOST_EVENT));
}

export function installAuthInterceptors(instance: AxiosInstance) {
  instance.interceptors.request.use((config) => {
    const access = tokenStore.getAccess();
    if (access && !PUBLIC_PATH.test(config.url ?? '')) {
      config.headers.Authorization = `Bearer ${access}`;
    }
    return config;
  });

  instance.interceptors.response.use(undefined, async (error) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error;

    const config = error.config as RetryConfig | undefined;
    if (!config || PUBLIC_PATH.test(config.url ?? '')) throw error;

    const code = (error.response.data as { code?: string } | undefined)?.code;

    if (code === 'AUTH_TOKEN_EXPIRED' && !config._retried) {
      config._retried = true;
      try {
        const access = await refreshAccessToken(instance.defaults.baseURL ?? '');
        config.headers.Authorization = `Bearer ${access}`;
        return instance.request(config);
      } catch (refreshError) {
        notifyAuthLost();
        throw refreshError;
      }
    }

    if (code === 'AUTH_TOKEN_INVALID' || code === 'UNAUTHORIZED' || code === 'AUTH_TOKEN_EXPIRED') {
      notifyAuthLost();
    }
    throw error;
  });
}
