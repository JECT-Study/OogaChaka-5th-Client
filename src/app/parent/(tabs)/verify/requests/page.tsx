'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES } from '@/constants';

export default function ParentVerifyRequestsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(ROUTES.parent.verify);
  }, [router]);

  return null;
}
