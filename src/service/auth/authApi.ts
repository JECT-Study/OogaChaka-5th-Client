import { api } from '../api';
import { tokenStore } from './tokenStore';
import type { Family } from '@/types/family/types';
import type { ApiEnvelope, AuthorizeResult, LoginResult, SocialProvider } from './types';

const PREFIX = '/api/v1/auth';
const NO_CREDENTIALS = { withCredentials: false };

export async function authorize(provider: SocialProvider) {
  const { data } = await api.get<ApiEnvelope<AuthorizeResult>>(
    `${PREFIX}/${provider.toUpperCase()}/authorize`,
    NO_CREDENTIALS,
  );
  return data.data;
}

export async function socialLogin(provider: SocialProvider, code: string, state: string) {
  const { data } = await api.post<ApiEnvelope<LoginResult>>(
    `${PREFIX}/social-login`,
    { provider: provider.toUpperCase(), code, state },
    NO_CREDENTIALS,
  );
  return data.data;
}

export async function fetchMyFamily() {
  try {
    const { data } = await api.get<ApiEnvelope<Family>>('/api/v1/families/me', NO_CREDENTIALS);
    return data.data;
  } catch {
    return null;
  }
}

export async function logout() {
  const refreshToken = tokenStore.getRefresh();
  try {
    if (refreshToken) {
      await api.post(`${PREFIX}/logout`, { refreshToken }, NO_CREDENTIALS);
    }
  } catch {
    return;
  } finally {
    tokenStore.clear();
  }
}
