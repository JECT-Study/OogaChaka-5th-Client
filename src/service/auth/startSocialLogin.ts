import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { authorize } from './authApi';
import { tokenStore } from './tokenStore';
import type { SocialProvider } from './types';

export async function startSocialLogin(provider: SocialProvider) {
  const { authorizationUrl, state } = await authorize(provider);
  tokenStore.setState(state);

  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url: authorizationUrl });
    return;
  }
  window.location.assign(authorizationUrl);
}
