'use client';

import { Suspense } from 'react';
import NoticeDetailScreen from '@/components/settings/common/NoticeDetailScreen';

export default function ParentNoticeDetailPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <NoticeDetailScreen />
    </Suspense>
  );
}
