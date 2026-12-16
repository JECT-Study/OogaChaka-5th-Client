import { Suspense } from 'react';
import CallbackClient from './CallbackClient';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ provider: 'google' }, { provider: 'kakao' }, { provider: 'naver' }];
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={null}>
      <CallbackClient />
    </Suspense>
  );
}
