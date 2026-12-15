'use client';

import { NotificationConsent } from '@/components/onboarding';
import { useRequireRole } from '@/hook/useRequireRole';

export default function ChildNotificationPage() {
  const allowed = useRequireRole('child');
  if (!allowed) return null;
  return <NotificationConsent role="child" />;
}
