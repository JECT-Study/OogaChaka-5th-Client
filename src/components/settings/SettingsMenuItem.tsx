'use client';

import ChevronRight from '@/components/Icon/ChevronRight';

interface ISettingsMenuItemProps {
  label: string;
  chevron?: boolean;
  onClick?: () => void;
}

export default function SettingsMenuItem({
  label,
  chevron = true,
  onClick,
}: ISettingsMenuItemProps) {
  const content = (
    <>
      <span className="text-label-normal min-w-0 flex-1 text-left [font-feature-settings:'ss10'] text-[16px] leading-[1.5] font-normal tracking-[0.0144px]">
        {label}
      </span>
      {chevron && (
        <span className="flex size-5 shrink-0 items-center justify-center">
          <ChevronRight size={14} color="var(--color-label-normal)" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (!onClick) {
    return <div className="flex h-[56px] w-full items-center justify-between px-3">{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="active:bg-label-normal/10 flex h-[56px] w-full cursor-pointer items-center justify-between rounded-sm px-3 transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none"
    >
      {content}
    </button>
  );
}
