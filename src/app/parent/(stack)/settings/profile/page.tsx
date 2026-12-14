'use client';

import { useRouter } from 'next/navigation';
import ProfileViewScreen from '@/components/settings/ProfileViewScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

export default function ParentMyProfilePage() {
  const router = useRouter();
  const guardianProfile = useParentSettingsStore((state) => state.guardianProfile);
  const copy = PARENT_SETTINGS_MESSAGES.profile;

  return (
    <ProfileViewScreen
      title={copy.myTitle}
      nickname={guardianProfile.nickname}
      avatarUrl={guardianProfile.avatarUrl}
      accountTypeBody={copy.guardianAccountTypeBody}
      onEdit={() => router.push(ROUTES.parent.settingsProfileEdit())}
      onDelete={() => router.push(ROUTES.parent.settingsWithdraw)}
      onChangeImageClick={() => router.push(ROUTES.parent.settingsProfileEdit(true))}
    />
  );
}
