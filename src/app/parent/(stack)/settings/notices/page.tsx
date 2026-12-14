'use client';

import { Suspense } from 'react';
import NoticeListScreen from '@/components/settings/common/NoticeListScreen';
import { ROUTES } from '@/constants';

export default function ParentNoticesPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <NoticeListScreen getDetailHref={ROUTES.parent.settingsNoticeDetail} />
    </Suspense>
  );
}
