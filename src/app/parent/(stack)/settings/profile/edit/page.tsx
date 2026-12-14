'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProfileEditScreen from '@/components/settings/ProfileEditScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

function ParentMyProfileEditContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const guardianProfile = useParentSettingsStore((state) => state.guardianProfile);
  const updateGuardianProfile = useParentSettingsStore((state) => state.updateGuardianProfile);

  const openImageSheet = searchParams.get('openImageSheet') === '1';

  return (
    <ProfileEditScreen
      initialNickname={guardianProfile.nickname}
      initialAvatarUrl={guardianProfile.avatarUrl}
      accountTypeBody={PARENT_SETTINGS_MESSAGES.profile.guardianAccountTypeBody}
      defaultImageSheetOpen={openImageSheet}
      onSave={updateGuardianProfile}
      onConfirmComplete={() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.replace(ROUTES.parent.settingsProfile);
        }
      }}
    />
  );
}

export default function ParentMyProfileEditPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <ParentMyProfileEditContent />
    </Suspense>
  );
}
