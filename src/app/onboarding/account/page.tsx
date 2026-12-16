'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Header } from '@/components';
import {
  BottomActionBar,
  ConsentSheet,
  DefaultProfileSheet,
  NicknameField,
  OnboardingHeading,
  ProfilePhotoSection,
  isValidNickname,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useUpdateMyProfile } from '@/service/user';

const { account } = ONBOARDING_MESSAGES;

export default function AccountSetupPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const [image, setImage] = useState<File>();
  const [nickname, setNickname] = useState('');
  const [defaultSheetOpen, setDefaultSheetOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);

  const updateProfile = useUpdateMyProfile({
    onSuccess: () => {
      setConsentOpen(false);
      router.replace(ROUTES.onboarding.childProfile);
    },
  });

  if (!allowed) return null;

  const pending = updateProfile.isPending;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-5 pb-10">
        <OnboardingHeading title={account.title} description={account.description} align="left" />

        <div className="flex flex-col gap-6">
          <ProfilePhotoSection
            file={image}
            onFileChange={setImage}
            size={162}
            editLabel={account.editPhoto}
            actionLabel={account.defaultProfile}
            onAction={() => setDefaultSheetOpen(true)}
            photoAriaLabel={account.photoAriaLabel}
            disabled={pending}
          />
          <NicknameField
            value={nickname}
            onChange={setNickname}
            placeholder={account.nicknamePlaceholder}
            disabled={pending}
          />
        </div>
      </div>

      <BottomActionBar disabled={!isValidNickname(nickname) || pending} onClick={() => setConsentOpen(true)}>
        {account.submit}
      </BottomActionBar>

      <DefaultProfileSheet
        open={defaultSheetOpen}
        onClose={() => setDefaultSheetOpen(false)}
        onSelect={setImage}
      />
      <ConsentSheet
        open={consentOpen}
        loading={pending}
        onClose={() => setConsentOpen(false)}
        onAgree={() =>
          updateProfile.mutate({
            request: { nickname, termsAgreed: true, marketingAgreed: false },
            image,
          })
        }
      />
    </div>
  );
}
