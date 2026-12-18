'use client';

import { useRouter } from 'next/navigation';
import { InfoCard, StackHeader } from '@/components/child';
import SettingsRow from '@/components/child/SettingsRow';
import { CHILD_SETTINGS_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { logout } from '@/service/auth/authApi';
import { useSessionStore } from '@/store/sessionStore';
import { useOverlayStore } from '@/store/useOverlayStore';

export default function ChildAccountPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { openOverlay } = useOverlayStore();

  if (!allowed) return null;

  function confirmLogout() {
    openOverlay({
      type: 'confirm-dialog',
      title: M.logoutDialog.title,
      description: M.logoutDialog.description,
      secondaryLabel: M.logoutDialog.cancel,
      primaryLabel: M.logoutDialog.confirm,
      primaryAppearance: 'outlined',
      onPrimary: () => {
        void logout().finally(() => {
          useSessionStore.getState().clearSession();
          router.replace(ROUTES.onboarding.start);
        });
      },
    });
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.accountTitle} />
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-10">
        {/* 자녀는 초대 코드로만 입장하므로 연결된 소셜 계정이 없다. */}
        <InfoCard title={M.loginInfoTitle}>{M.inviteLogin}</InfoCard>

        <section className="flex flex-col pt-4">
          <h2 className="text-caption-2 text-label-alternative px-2">{M.emailSection}</h2>
          <SettingsRow
            label={M.familyManage}
            onClick={() => router.push(ROUTES.child.settingsFamily)}
          />
          <SettingsRow label={M.logout} onClick={confirmLogout} />
        </section>
      </div>
    </div>
  );
}
