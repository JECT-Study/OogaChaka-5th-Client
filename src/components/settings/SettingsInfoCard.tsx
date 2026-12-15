'use client';

interface ISettingsInfoCardProps {
  title: string;
  body: string;
  variant?: 'panel' | 'accountType';
  onClick?: () => void;
}

export default function SettingsInfoCard({
  title,
  body,
  variant = 'panel',
  onClick,
}: ISettingsInfoCardProps) {
  const titleClassName =
    variant === 'accountType'
      ? "text-label-normal text-[16px] leading-[1.5] font-semibold tracking-[-0.352px] [font-feature-settings:'ss10']"
      : 'text-label-normal text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px]';

  const bodyClassName =
    variant === 'accountType'
      ? "text-label-neutral text-[13px] leading-[1.385] font-bold tracking-[0.0325px] break-keep [font-feature-settings:'ss10']"
      : "text-label-neutral text-[15px] leading-[1.6] font-normal tracking-[0.021px] break-keep [font-feature-settings:'ss10']";

  const content = (
    <>
      <p className={titleClassName}>{title}</p>
      <p className={bodyClassName}>{body}</p>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="bg-background-normal-normal active:bg-label-normal/10 flex w-full cursor-pointer flex-col gap-2 rounded-lg p-4 text-left transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="bg-background-normal-normal flex w-full flex-col gap-2 rounded-lg p-4 text-left">
      {content}
    </div>
  );
}
