'use client';

import { useRouter } from 'next/navigation';
import { InfoCard, StackHeader } from '@/components/child';
import SettingsRow from '@/components/child/SettingsRow';
import { CHILD_SETTINGS_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { logout } from '@/service/auth/authApi';
import { useGetChildSettings } from '@/service/child';
import { useSessionStore } from '@/store/sessionStore';
import { useOverlayStore } from '@/store/useOverlayStore';

const PROVIDER_LABEL = { KAKAO: '카카오', NAVER: '네이버', GOOGLE: '구글' } as const;

export default function ChildAccountPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { openOverlay } = useOverlayStore();
  const { data } = useGetChildSettings();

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

  const provider = data?.loginProvider;

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.accountTitle} />
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-10">
        <InfoCard title={M.loginInfoTitle}>
          {provider ? M.loginInfoDescription : M.inviteLogin}
        </InfoCard>

        {provider && data?.loginAccount && (
          <p className="bg-[#fee500] text-body-2-normal flex h-12 items-center rounded-[8px] px-4 text-black/85">
            {M.providerAccount(PROVIDER_LABEL[provider], data.loginAccount)}
          </p>
        )}

        {provider && (
          <section className="flex flex-col pt-4">
            <h2 className="text-caption-2 text-label-alternative px-2">{M.linkedSection}</h2>
            {(Object.keys(PROVIDER_LABEL) as (keyof typeof PROVIDER_LABEL)[])
              .filter((key) => key !== provider)
              .map((key) => (
                <SettingsRow key={key} label={PROVIDER_LABEL[key]} chevron={false} />
              ))}
          </section>
        )}

        <section className="flex flex-col pt-4">
          <h2 className="text-caption-2 text-label-alternative px-2">{M.emailSection}</h2>
          <SettingsRow label={M.familyManage} onClick={() => router.push(ROUTES.child.settingsFamily)} />
          <SettingsRow label={M.logout} onClick={confirmLogout} />
        </section>
      </div>
    </div>
  );
}
