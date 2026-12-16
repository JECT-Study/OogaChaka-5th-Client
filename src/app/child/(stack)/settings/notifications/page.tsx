'use client';

import { Suspense } from 'react';
import PushNotificationScreen from '@/components/settings/common/PushNotificationScreen';
import { useRequireRole } from '@/hook/useRequireRole';

export default function ChildNotificationsSettingsPage() {
  const allowed = useRequireRole('child');
  if (!allowed) return null;

  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <PushNotificationScreen />
    </Suspense>
  );
}
