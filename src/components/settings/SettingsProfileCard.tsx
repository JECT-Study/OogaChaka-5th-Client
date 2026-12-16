'use client';

import Avatar from '@/components/common/avatar/Avatar';
import ChevronRight from '@/components/Icon/ChevronRight';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';

interface ISettingsProfileCardProps {
  name: string;
  subtitle: string;
  avatarUrl?: string | null;
  onClick: () => void;
}

export default function SettingsProfileCard({
  name,
  subtitle,
  avatarUrl,
  onClick,
}: ISettingsProfileCardProps) {
  // 프로필 이미지(/api/v1/images/**)는 Bearer 토큰이 있어야 내려온다.
  const imageSrc = useProtectedImageUrl(avatarUrl);

  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-background-normal-normal active:bg-label-normal/10 flex h-[100px] w-full cursor-pointer items-center gap-4 rounded-lg px-3 py-3 text-left transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none"
    >
      <Avatar width={64} height={64} src={imageSrc ?? undefined} alt={`${name} 프로필 이미지`} />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-label-normal truncate text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px]">
          {name}
        </span>
        <span className="text-label-normal truncate [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
          {subtitle}
        </span>
      </div>

      <span className="flex size-5 shrink-0 items-center justify-center">
        <ChevronRight size={14} color="var(--color-label-normal)" aria-hidden="true" />
      </span>
    </button>
  );
}
