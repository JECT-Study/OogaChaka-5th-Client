'use client';

import Image from 'next/image';

interface ISocialAccountBannerProps {
  label: string;
  variant?: 'kakao' | 'neutral';
  onClick?: () => void;
}

export default function SocialAccountBanner({
  label,
  variant = 'kakao',
  onClick,
}: ISocialAccountBannerProps) {
  const surfaceClassName =
    variant === 'kakao'
      ? 'bg-[#fee500] active:brightness-95'
      : 'bg-background-normal-normal active:bg-label-normal/10';

  const content = (
    <>
      {variant === 'kakao' && (
        <Image
          src="/figma/kakao-logo.svg"
          alt=""
          aria-hidden="true"
          width={18}
          height={18}
          unoptimized
          className="size-[18px] shrink-0"
        />
      )}
      <span className="truncate [font-feature-settings:'ss10'] text-[15px] leading-[1.467] font-semibold tracking-[0.021px] text-[#000000d9]">
        {label}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`flex h-[50px] w-full cursor-pointer items-center gap-4 rounded-sm px-4 text-left transition-all [-webkit-tap-highlight-color:transparent] focus:outline-none ${surfaceClassName}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`flex h-[50px] w-full items-center gap-4 rounded-sm px-4 ${
        variant === 'kakao' ? 'bg-[#fee500]' : 'bg-background-normal-normal'
      }`}
    >
      {content}
    </div>
  );
}
