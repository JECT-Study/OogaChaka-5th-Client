'use client';

import { Capacitor } from '@capacitor/core';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components';
import { ROUTES } from '@/constants';
import { fetchFamilyConnected, socialLogin } from '@/service/auth/authApi';
import { tokenStore } from '@/service/auth/tokenStore';
import { useSessionStore } from '@/store/sessionStore';
import type { SocialProvider } from '@/types/auth/types';

const APP_SCHEME = 'oogachaka';

type Mode = 'pending' | 'relay' | 'error';

export default function CallbackClient() {
  const { provider: rawProvider } = useParams<{ provider: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const started = useRef(false);
  const [mode, setMode] = useState<Mode>('pending');
  const [appUrl, setAppUrl] = useState('');

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const provider = String(rawProvider).toUpperCase() as SocialProvider;

    if (!Capacitor.isNativePlatform()) {
      const url = `${APP_SCHEME}://auth/callback/${provider.toLowerCase()}${window.location.search}`;
      setAppUrl(url);
      setMode('relay');
      window.location.href = url;
      return;
    }

    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const saved = tokenStore.getState();
    tokenStore.clearState();

    if (searchParams.get('error') || !code || !state || !saved || saved !== state) {
      setMode('error');
      return;
    }

    socialLogin(provider, code, state)
      .then(async (result) => {
        tokenStore.set(result.tokens);
        const familyConnected = await fetchFamilyConnected();
        const { accessToken, refreshToken, accessTokenExpiresIn, refreshTokenExpiresIn } =
          result.tokens;
        useSessionStore.getState().setSession({
          accessToken,
          refreshToken,
          accessTokenExpiresIn,
          refreshTokenExpiresIn,
          user: {
            userId: result.userId,
            nickname: '',
            role: 'PARENT',
            isNewUser: result.isNewUser,
            familyConnected,
          },
        });
        if (familyConnected) {
          router.replace(ROUTES.parent.home);
          return;
        }
        router.replace(
          result.isNewUser ? ROUTES.onboarding.account : ROUTES.onboarding.childProfile,
        );
      })
      .catch(() => setMode('error'));
  }, [rawProvider, router, searchParams]);

  if (mode === 'pending') return null;

  return (
    <main className="px-page flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <p className="text-body-1-reading text-label-normal">
        {mode === 'relay'
          ? '앱으로 돌아가는 중이에요.'
          : '로그인에 실패했어요. 다시 시도해 주세요.'}
      </p>
      {mode === 'relay' ? (
        <Button width="100%" onClick={() => (window.location.href = appUrl)}>
          앱으로 돌아가기
        </Button>
      ) : (
        <Button width="100%" onClick={() => router.replace(ROUTES.onboarding.start)}>
          처음으로
        </Button>
      )}
    </main>
  );
}
