'use client';

import { useRouter } from 'next/navigation';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SettingsProfileCard from '@/components/settings/SettingsProfileCard';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useGetMyFamily } from '@/service/family';
import { useGetMyProfile } from '@/service/user';

export default function ParentSettingsPage() {
  const router = useRouter();
  const { data: myProfile } = useGetMyProfile();
  // 가족이 없으면 404 FAMILY_NOT_FOUND라 자녀 카드만 숨긴다.
  const { data: family } = useGetMyFamily();
  const connectedChild = family?.members.find(
    (member) => member.familyRole === 'CHILD' && member.connected,
  );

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
          {myProfile && (
            <SettingsProfileCard
              name={myProfile.nickname}
              subtitle={copy.myProfileSubtitle}
              avatarUrl={myProfile.profileImageUrl}
              onClick={() => router.push(ROUTES.parent.settingsProfile)}
            />
          )}

          {connectedChild && (
            <SettingsProfileCard
              name={connectedChild.nickname}
              subtitle={copy.childProfileSubtitle}
              avatarUrl={connectedChild.profileImageUrl}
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
