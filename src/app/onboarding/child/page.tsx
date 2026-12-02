'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  BottomActionBar,
  NicknameField,
  OnboardingHeader,
  OnboardingHeading,
  ProfileImageField,
  isValidNickname,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ONBOARDING_PROGRESS, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useCreateChild } from '@/service/family';

const { childProfile } = ONBOARDING_MESSAGES;

export default function ChildProfilePage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const [image, setImage] = useState<File>();
  const [nickname, setNickname] = useState('');

  const createChild = useCreateChild({
    onSuccess: () => router.push(ROUTES.onboarding.inviteShare),
  });

  if (!allowed) return null;

  const pending = createChild.isPending;
  const canSubmit = isValidNickname(nickname) && !pending;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader progress={ONBOARDING_PROGRESS.childProfile} />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-8 pb-10">
        <OnboardingHeading title={childProfile.title} align="left" />

        <div className="mt-6 flex flex-col gap-4">
          <ProfileImageField onChange={setImage} disabled={pending} />
          <NicknameField
            value={nickname}
            onChange={setNickname}
            placeholder={childProfile.nicknamePlaceholder}
            notices={childProfile.notices}
            disabled={pending}
          />
        </div>
      </div>

      <BottomActionBar
        disabled={!canSubmit}
        onClick={() => createChild.mutate({ request: { nickname }, image })}
      >
        {childProfile.submit}
      </BottomActionBar>
    </div>
  );
}
