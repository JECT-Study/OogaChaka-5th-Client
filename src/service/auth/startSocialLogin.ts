import { authorize } from './authApi';
import { tokenStore } from './tokenStore';
import type { SocialProvider } from './types';

export async function startSocialLogin(provider: SocialProvider) {
  const { authorizationUrl, state } = await authorize(provider);
  tokenStore.setState(state);
  window.location.assign(authorizationUrl);
}
