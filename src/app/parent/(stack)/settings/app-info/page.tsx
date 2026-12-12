'use client';

import { Suspense } from 'react';
import AppInfoScreen from '@/components/settings/common/AppInfoScreen';

export default function ParentAppInfoPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <AppInfoScreen />
    </Suspense>
  );
}
