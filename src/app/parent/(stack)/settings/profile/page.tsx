'use client';

import { useRouter } from 'next/navigation';
import { Empty } from '@/components';
import ProfileViewScreen from '@/components/settings/ProfileViewScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useGetMyProfile } from '@/service/user';

export default function ParentMyProfilePage() {
  const router = useRouter();
  const { data: profile, isError, refetch } = useGetMyProfile();
  const copy = PARENT_SETTINGS_MESSAGES.profile;

  if (isError && !profile) {
    return (
      <div className="bg-static-white flex min-h-0 flex-1 items-center">
        <Empty title={copy.loadFailed} actionLabel={copy.retry} onAction={() => void refetch()} />
      </div>
    );
  }

  if (!profile) {
    return <div className="bg-static-white flex min-h-0 flex-1 flex-col" />;
  }

  return (
    <ProfileViewScreen
      title={copy.myTitle}
      nickname={profile.nickname}
      avatarUrl={profile.profileImageUrl}
      accountTypeBody={copy.guardianAccountTypeBody}
      onEdit={() => router.push(ROUTES.parent.settingsProfileEdit())}
      onDelete={() => router.push(ROUTES.parent.settingsWithdraw)}
      onChangeImageClick={() => router.push(ROUTES.parent.settingsProfileEdit(true))}
    />
  );
}
