'use client';

import { NotificationConsent } from '@/components/onboarding';
import { useRequireRole } from '@/hook/useRequireRole';

export default function ParentNotificationPage() {
  const allowed = useRequireRole('parent');
  if (!allowed) return null;
  return <NotificationConsent role="parent" />;
}
