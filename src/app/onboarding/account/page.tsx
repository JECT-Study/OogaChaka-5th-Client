'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  AgreementCheckbox,
  BottomActionBar,
  NicknameField,
  OnboardingHeader,
  OnboardingHeading,
  ProfileImageField,
  isValidNickname,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ONBOARDING_PROGRESS, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useUpdateMyProfile } from '@/service/user';

const { account } = ONBOARDING_MESSAGES;

export default function AccountSetupPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const [image, setImage] = useState<File>();
  const [nickname, setNickname] = useState('');
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [marketingAgreed, setMarketingAgreed] = useState(false);

  const updateProfile = useUpdateMyProfile({
    onSuccess: () => router.replace(ROUTES.onboarding.childProfile),
  });

  if (!allowed) return null;

  const pending = updateProfile.isPending;
  const canSubmit = isValidNickname(nickname) && termsAgreed && !pending;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader progress={ONBOARDING_PROGRESS.account} />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-8 pb-10">
        <OnboardingHeading title={account.title} align="left" />

        <div className="mt-6 flex flex-col gap-4">
          <ProfileImageField onChange={setImage} disabled={pending} />
          <NicknameField
            value={nickname}
            onChange={setNickname}
            placeholder={account.nicknamePlaceholder}
            disabled={pending}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 py-3">
          <AgreementCheckbox
            label={account.termsAgreement}
            checked={termsAgreed}
            onChange={setTermsAgreed}
            disabled={pending}
          />
          <AgreementCheckbox
            label={account.marketingAgreement}
            checked={marketingAgreed}
            onChange={setMarketingAgreed}
            disabled={pending}
          />
        </div>
      </div>

      <BottomActionBar
        disabled={!canSubmit}
        onClick={() =>
          updateProfile.mutate({ request: { nickname, termsAgreed, marketingAgreed }, image })
        }
      >
        {account.submit}
      </BottomActionBar>
    </div>
  );
}
