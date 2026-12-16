'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState, type ReactNode } from 'react';
import { useSessionStore } from '@/store/sessionStore';

const HAS_API_BASE_URL = Boolean(
  process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
);

const SHOULD_USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === 'true' ||
  (process.env.NEXT_PUBLIC_USE_MOCKS !== 'false' && !HAS_API_BASE_URL);

const HAS_API_BASE_URL = Boolean(
  process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
);

const SHOULD_USE_MOCKS =
  process.env.NEXT_PUBLIC_USE_MOCKS === 'true' ||
  (process.env.NEXT_PUBLIC_USE_MOCKS !== 'false' && !HAS_API_BASE_URL);

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [ready, setReady] = useState(!SHOULD_USE_MOCKS);
  const [error, setError] = useState(false);

  // 로그아웃·계정 전환으로 세션 토큰이 바뀌면 이전 계정의 조회 캐시를 비운다.
  useEffect(
    () =>
      useSessionStore.subscribe((state, prev) => {
        if (state.accessToken !== prev.accessToken) queryClient.clear();
      }),
    [queryClient],
  );

  useEffect(() => {
    if (!SHOULD_USE_MOCKS) return;
    import('@/mocks/browser')
      .then(({ startMocking }) => startMocking())
      .then(() => setReady(true))
      .catch((cause) => {
        console.error('[mocks] Startup failed', cause);
        setError(true);
      });
  }, []);

  if (error)
    return <p role="alert">모의 데이터를 시작하지 못했어요. 페이지를 새로고침해 주세요.</p>;
  if (!ready) return null;
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
