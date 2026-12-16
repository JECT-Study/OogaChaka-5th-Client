import type { ComponentProps, ReactNode } from 'react';
import GoogleLogo from '@/components/Icon/brand/GoogleLogo';
import KakaoLogo from '@/components/Icon/brand/KakaoLogo';
import NaverLogo from '@/components/Icon/brand/NaverLogo';
import { cx } from '@/components/common/text/Fieldstyles';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import type { SocialProvider } from '@/types/auth/types';

type SocialLoginButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  provider: SocialProvider;
};

// 각 소셜 브랜드 가이드 색상
const PROVIDER_STYLE: Record<
  SocialProvider,
  { className: string; icon: ReactNode; label: string }
> = {
  KAKAO: {
    className: 'bg-[#fee500] text-[rgba(0,0,0,0.85)]',
    icon: <KakaoLogo aria-hidden />,
    label: ONBOARDING_MESSAGES.signup.kakao,
  },
  NAVER: {
    className: 'border border-[#e6e6ea] bg-white text-[#767678]',
    icon: <NaverLogo aria-hidden />,
    label: ONBOARDING_MESSAGES.signup.naver,
  },
  GOOGLE: {
    className: 'border border-[#e6e6ea] bg-[#f2f4f6] text-[#1e1e1e]',
    icon: <GoogleLogo aria-hidden />,
    label: ONBOARDING_MESSAGES.signup.google,
  },
};

export default function SocialLoginButton({
  provider,
  type = 'button',
  className,
  ...props
}: SocialLoginButtonProps) {
  const { className: providerClassName, icon, label } = PROVIDER_STYLE[provider];

  return (
    <button
      type={type}
      className={cx(
        'text-body-2-normal flex h-12.5 w-full items-center justify-center gap-4 overflow-hidden rounded-sm px-4 tracking-[0.021px] transition-opacity [font-feature-settings:"ss10"] active:opacity-80 disabled:cursor-not-allowed disabled:opacity-60',
        providerClassName,
        className,
      )}
      {...props}
    >
      {icon}
      {label}
    </button>
  );
}
