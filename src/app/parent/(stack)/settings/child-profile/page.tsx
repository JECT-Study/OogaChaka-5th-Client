'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Empty, snackbar } from '@/components';
import ProfileViewScreen from '@/components/settings/ProfileViewScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { isFamilyNotFound, useGetMyFamily } from '@/service/family';

export default function ParentChildProfilePage() {
  const router = useRouter();
  const { data: family, isPending, isError, error, refetch } = useGetMyFamily();
  const child = family?.members.find((member) => member.familyRole === 'CHILD');

  const copy = PARENT_SETTINGS_MESSAGES.profile;
  // 가족이 없거나(404) 자녀가 없으면 가족 연결 관리로 돌려보낸다.
  const noChild = (!isPending && !isError && !child) || isFamilyNotFound(error);

  useEffect(() => {
    if (noChild) router.replace(ROUTES.parent.settingsFamily);
  }, [noChild, router]);

  if (isError && !noChild) {
    return (
      <div className="bg-static-white flex min-h-0 flex-1 items-center">
        <Empty
          title={PARENT_SETTINGS_MESSAGES.family.loadFailed}
          actionLabel={PARENT_SETTINGS_MESSAGES.family.retry}
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  if (!child) {
    return <div className="bg-static-white flex min-h-0 flex-1 flex-col" />;
  }

  return (
    <ProfileViewScreen
      title={copy.childTitle}
      nickname={child.nickname}
      avatarUrl={child.profileImageUrl}
      accountTypeBody={copy.childAccountTypeBody}
      onEdit={() => router.push(ROUTES.parent.settingsChildProfileEdit())}
      // 자녀 프로필 삭제 API가 아직 없다.
      onDelete={() =>
        snackbar(copy.deleteChildUnsupported, { message: false, position: 'bottom-center' })
      }
      onChangeImageClick={() => router.push(ROUTES.parent.settingsChildProfileEdit(true))}
    />
  );
}
