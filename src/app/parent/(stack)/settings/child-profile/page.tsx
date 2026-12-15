'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { snackbar } from '@/components';
import ProfileViewScreen from '@/components/settings/ProfileViewScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useOverlayStore } from '@/store/useOverlayStore';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

export default function ParentChildProfilePage() {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const childProfile = useParentSettingsStore((state) => state.childProfile);
  const deleteChildProfile = useParentSettingsStore((state) => state.deleteChildProfile);

  const copy = PARENT_SETTINGS_MESSAGES.profile;

  useEffect(() => {
    if (!childProfile) {
      router.replace(ROUTES.parent.settingsFamily);
    }
  }, [childProfile, router]);

  if (!childProfile) {
    return null;
  }

  function handleDeleteChild() {
    openOverlay({
      type: 'confirm-dialog',
      title: copy.deleteChildModal.title,
      description: copy.deleteChildModal.description,
      secondaryLabel: copy.deleteChildModal.cancelLabel,
      primaryLabel: copy.deleteChildModal.confirmLabel,
      primaryAppearance: 'secondary',
      onPrimary: () => {
        deleteChildProfile();
        snackbar(copy.deleteChildModal.successToast, {
          message: true,
          position: 'bottom-center',
        });
        router.replace(ROUTES.parent.settingsFamily);
      },
    });
  }

  return (
    <ProfileViewScreen
      title={copy.childTitle}
      nickname={childProfile.nickname}
      avatarUrl={childProfile.avatarUrl}
      accountTypeBody={copy.childAccountTypeBody}
      onEdit={() => router.push(ROUTES.parent.settingsChildProfileEdit())}
      onDelete={handleDeleteChild}
      onChangeImageClick={() => router.push(ROUTES.parent.settingsChildProfileEdit(true))}
    />
  );
}
