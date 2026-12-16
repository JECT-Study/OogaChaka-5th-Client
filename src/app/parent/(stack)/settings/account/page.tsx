'use client';

import { useRouter } from 'next/navigation';
import { snackbar } from '@/components';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SocialAccountBanner from '@/components/settings/SocialAccountBanner';
import {
  PARENT_SETTINGS_MESSAGES,
  ROUTES,
  SOCIAL_PROVIDERS,
  SOCIAL_PROVIDER_ORDER,
} from '@/constants';
import { logout } from '@/service/auth/authApi';
import { useSessionStore } from '@/store/sessionStore';
import { useOverlayStore } from '@/store/useOverlayStore';

export default function ParentAccountSettingsPage() {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const copy = PARENT_SETTINGS_MESSAGES.account;

  function handleLogoutClick() {
    openOverlay({
      type: 'confirm-dialog',
      title: copy.logoutModal.title,
      description: copy.logoutModal.description,
      secondaryLabel: copy.logoutModal.cancelLabel,
      primaryLabel: copy.logoutModal.confirmLabel,
      primaryAppearance: 'outlined',
      onPrimary: () => {
        // 서버 refresh token 폐기 후 로컬 토큰·세션을 비우고 온보딩 첫 화면으로 보낸다.
        void logout().finally(() => {
          useSessionStore.getState().clearSession();
          snackbar(copy.logoutModal.successToast, {
            message: true,
            position: 'bottom-center',
          });
          router.replace(ROUTES.onboarding.start);
        });
      },
    });
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-6 pb-8">
        <section aria-label={copy.loginInfoTitle} className="flex flex-col gap-4">
          <SettingsInfoCard title={copy.loginInfoTitle} body={copy.loginInfoBody} />
          <SocialAccountBanner
            variant="kakao"
            label={SOCIAL_PROVIDERS.kakao.bannerLabel}
            onClick={() => router.push(ROUTES.parent.settingsAccountService('kakao'))}
          />
        </section>

        <section aria-label={copy.connectedServicesHeading} className="flex flex-col gap-2">
          <h2 className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
            {copy.connectedServicesHeading}
          </h2>
          <div className="flex flex-col gap-2">
            {SOCIAL_PROVIDER_ORDER.map((providerId) => {
              const provider = SOCIAL_PROVIDERS[providerId];
              return (
                <SettingsMenuItem
                  key={providerId}
                  label={provider.menuLabel}
                  chevron={false}
                  onClick={() => router.push(ROUTES.parent.settingsAccountService(providerId))}
                />
              );
            })}
          </div>
        </section>

        <section aria-label={copy.accountEmailHeading} className="flex flex-col gap-4">
          <h2 className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
            {copy.accountEmailHeading}
          </h2>
          <div className="flex flex-col gap-4">
            <SettingsMenuItem
              label={copy.menuFamily}
              onClick={() => router.push(ROUTES.parent.settingsFamily)}
            />
            <SettingsMenuItem label={copy.menuLogout} onClick={handleLogoutClick} />
            <SettingsMenuItem
              label={copy.menuWithdraw}
              onClick={() => router.push(ROUTES.parent.settingsWithdraw)}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
