'use client';

import { useRouter } from 'next/navigation';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SettingsProfileCard from '@/components/settings/SettingsProfileCard';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

export default function ParentSettingsPage() {
  const router = useRouter();
  const guardianProfile = useParentSettingsStore((state) => state.guardianProfile);
  const childProfile = useParentSettingsStore((state) => state.childProfile);
  const isFamilyConnected = useParentSettingsStore((state) => state.isFamilyConnected);

  const copy = PARENT_SETTINGS_MESSAGES.main;

  const menuItems = [
    { label: copy.menuAccount, href: ROUTES.parent.settingsAccount },
    { label: copy.menuNotification, href: ROUTES.parent.settingsNotifications },
    { label: copy.menuNotice, href: ROUTES.parent.settingsNotices },
    { label: copy.menuInquiry, href: ROUTES.parent.settingsInquiry },
    { label: copy.menuServiceInfo, href: ROUTES.parent.settingsService },
    { label: copy.menuAppInfo, href: ROUTES.parent.settingsAppInfo },
  ];

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <header className="bg-static-white pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
        <h1 className="text-heading-1 text-label-strong py-2 [font-feature-settings:'ss10']">
          {copy.title}
        </h1>
      </header>

      <div className="flex flex-col gap-8 pt-6 pb-4">
        <section aria-label="프로필" className="flex flex-col gap-3">
          <SettingsProfileCard
            name={guardianProfile.nickname}
            subtitle={copy.myProfileSubtitle}
            avatarUrl={guardianProfile.avatarUrl}
            onClick={() => router.push(ROUTES.parent.settingsProfile)}
          />

          {isFamilyConnected && childProfile && (
            <SettingsProfileCard
              name={childProfile.nickname}
              subtitle={copy.childProfileSubtitle}
              avatarUrl={childProfile.avatarUrl}
              onClick={() => router.push(ROUTES.parent.settingsChildProfile)}
            />
          )}
        </section>

        <nav aria-label="설정 메뉴" className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <SettingsMenuItem
              key={item.href}
              label={item.label}
              onClick={() => router.push(item.href)}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}
