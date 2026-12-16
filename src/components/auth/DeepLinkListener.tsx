'use client';

import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES } from '@/constants';
import { AUTH_LOST_EVENT } from '@/service/auth/authInterceptors';
import { useSessionStore } from '@/store/sessionStore';

const CALLBACK_PATTERN = /^oogachaka:\/\/auth\/callback\/([a-z]+)(\?.*)?$/i;

export default function DeepLinkListener() {
  const router = useRouter();

  useEffect(() => {
    const onAuthLost = () => {
      useSessionStore.getState().clearSession();
      router.replace(ROUTES.onboarding.start);
    };
    window.addEventListener(AUTH_LOST_EVENT, onAuthLost);
    return () => window.removeEventListener(AUTH_LOST_EVENT, onAuthLost);
  }, [router]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const handle = (url: string) => {
      const match = CALLBACK_PATTERN.exec(url);
      if (!match) return;
      const [, provider, query = ''] = match;
      Browser.close().catch(() => undefined);
      router.push(`/auth/callback/${provider.toLowerCase()}${query}`);
    };

    App.getLaunchUrl().then((launch) => {
      if (launch?.url) handle(launch.url);
    });
    const listener = App.addListener('appUrlOpen', ({ url }) => handle(url));

    return () => {
      listener.then((l) => l.remove());
    };
  }, [router]);

  return null;
}
