'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Empty, snackbar } from '@/components';
import ProfileEditScreen from '@/components/settings/ProfileEditScreen';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { toUploadImage } from '@/lib/toUploadImage';
import { useGetMyProfile, useUpdateMyAccountProfile } from '@/service/user';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg'];

const copy = PARENT_SETTINGS_MESSAGES.profile;

function rejectWith(message: string): Promise<never> {
  snackbar(message, { message: false, position: 'bottom-center' });
  return Promise.reject(new Error(message));
}

function ParentMyProfileEditContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: profile, isError, refetch } = useGetMyProfile();
  const updateProfile = useUpdateMyAccountProfile();

  const openImageSheet = searchParams.get('openImageSheet') === '1';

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

  async function handleSave({
    nickname,
    avatarUrl,
    imageFile,
  }: {
    nickname: string;
    avatarUrl: string | null;
    imageFile: File | null;
  }) {
    // 서버는 기본 이미지로 되돌리는 방법을 제공하지 않는다.
    if (!imageFile && avatarUrl === null && profile?.profileImageUrl) {
      return rejectWith(copy.imageResetUnsupported);
    }

    // 카메라 원본은 5MB를 넘는 경우가 많아서, 먼저 줄인 뒤 용량과 형식을 검사한다.
    const image = imageFile ? await toUploadImage(imageFile).catch(() => null) : undefined;
    if (image === null || (image && !ACCEPTED_IMAGE_TYPES.includes(image.type))) {
      return rejectWith(copy.imageTypeError);
    }
    if (image && image.size > MAX_IMAGE_BYTES) {
      return rejectWith(copy.imageSizeError);
    }

    await updateProfile.mutateAsync({ nickname, image });
  }

  return (
    <ProfileEditScreen
      initialNickname={profile.nickname}
      initialAvatarUrl={profile.profileImageUrl}
      accountTypeBody={copy.guardianAccountTypeBody}
      defaultImageSheetOpen={openImageSheet}
      onSave={handleSave}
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
