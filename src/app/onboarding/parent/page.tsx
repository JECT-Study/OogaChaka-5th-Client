'use client';

import { useRouter } from 'next/navigation';
import { BrandLogo, SignupNudge, SocialLoginButton } from '@/components/onboarding';
import { ROUTES } from '@/constants';
import { useSocialLogin } from '@/service/auth';
import type { SocialProvider } from '@/types/auth/types';

const PROVIDERS: readonly SocialProvider[] = ['KAKAO', 'NAVER', 'GOOGLE'];

export default function ParentSignupPage() {
  const router = useRouter();
  const socialLogin = useSocialLogin({
    onSuccess: ({ user }) => {
      if (user.familyConnected) {
        router.replace(ROUTES.parent.home);
        return;
      }
      router.replace(user.isNewUser ? ROUTES.onboarding.account : ROUTES.onboarding.childProfile);
    },
  });

  return (
    <div className="pt-safe flex min-h-0 flex-1 flex-col">
      <section className="flex flex-1 items-center justify-center pb-15">
        <BrandLogo />
      </section>

      <section
        aria-busy={socialLogin.isPending}
        className="flex shrink-0 flex-col gap-3 pb-[calc(24px+env(safe-area-inset-bottom,0px))]"
      >
        {PROVIDERS.map((provider, index) => (
          <div key={provider} className="relative">
            {index === 0 && (
              <SignupNudge className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2" />
            )}
            <SocialLoginButton
              provider={provider}
              disabled={socialLogin.isPending}
              onClick={() => socialLogin.mutate(provider)}
            />
          </div>
        ))}
      </section>
    </div>
  );
}
