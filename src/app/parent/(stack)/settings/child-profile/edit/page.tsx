'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import ProfileEditScreen from '@/components/settings/ProfileEditScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

function ParentChildProfileEditContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const childProfile = useParentSettingsStore((state) => state.childProfile);
  const updateChildProfile = useParentSettingsStore((state) => state.updateChildProfile);

  const openImageSheet = searchParams.get('openImageSheet') === '1';

  useEffect(() => {
    if (!childProfile) {
      router.replace(ROUTES.parent.settingsFamily);
    }
  }, [childProfile, router]);

  if (!childProfile) {
    return null;
  }

  return (
    <ProfileEditScreen
      initialNickname={childProfile.nickname}
      initialAvatarUrl={childProfile.avatarUrl}
      accountTypeBody={PARENT_SETTINGS_MESSAGES.profile.childAccountTypeBody}
      defaultImageSheetOpen={openImageSheet}
      onSave={updateChildProfile}
      onConfirmComplete={() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.replace(ROUTES.parent.settingsChildProfile);
        }
      }}
    />
  );
}

export default function ParentChildProfileEditPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <ParentChildProfileEditContent />
    </Suspense>
  );
}
