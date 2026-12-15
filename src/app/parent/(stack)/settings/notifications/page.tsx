'use client';

import { Suspense } from 'react';
import PushNotificationScreen from '@/components/settings/common/PushNotificationScreen';

export default function ParentNotificationsSettingsPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <PushNotificationScreen />
    </Suspense>
  );
}
