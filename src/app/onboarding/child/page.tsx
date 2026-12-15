'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Header } from '@/components';
import {
  ASSISTIVE_BUTTON_STYLE,
  BottomActionBar,
  NicknameField,
  OnboardingHeading,
  ProfilePhotoSection,
  isValidNickname,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useCreateChild, useCreateInvitation } from '@/service/family';

const { childProfile } = ONBOARDING_MESSAGES;

export default function ChildProfilePage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const [image, setImage] = useState<File>();
  const [nickname, setNickname] = useState('');

  const createInvitation = useCreateInvitation({
    onSuccess: () => router.push(ROUTES.onboarding.invite),
  });
  const createChild = useCreateChild({
    onSuccess: (child) => createInvitation.mutate({ childId: child.childId }),
  });

  if (!allowed) return null;

  const pending = createChild.isPending || createInvitation.isPending;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-5 pb-10">
        <OnboardingHeading
          title={childProfile.title}
          description={childProfile.description}
          align="left"
        />

        <div className="flex flex-col gap-6">
          <ProfilePhotoSection
            file={image}
            onFileChange={setImage}
            size={140}
            actionLabel={childProfile.changePhoto}
            photoAriaLabel={childProfile.changePhoto}
            disabled={pending}
          />
          <div className="flex flex-col gap-3.5">
            <NicknameField
              value={nickname}
              onChange={setNickname}
              placeholder={childProfile.nicknamePlaceholder}
              disabled={pending}
            />
            <p className="bg-primary-subtle text-body-1-reading text-label-neutral rounded-md px-4 py-3 tracking-[0.0144px] text-pretty">
              {childProfile.notice}
            </p>
          </div>
        </div>
      </div>

      <BottomActionBar
        style={ASSISTIVE_BUTTON_STYLE}
        disabled={pending}
        onClick={() => router.back()}
        secondaryAction={{
          label: childProfile.connect,
          disabled: !isValidNickname(nickname) || pending,
          onClick: () => createChild.mutate({ request: { nickname }, image }),
        }}
      >
        {childProfile.cancel}
      </BottomActionBar>
    </div>
  );
}
