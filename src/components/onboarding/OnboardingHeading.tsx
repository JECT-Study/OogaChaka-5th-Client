import { cx } from '@/components/common/text/Fieldstyles';

type OnboardingHeadingProps = {
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
};

export default function OnboardingHeading({
  title,
  description,
  align = 'center',
  className,
}: OnboardingHeadingProps) {
  return (
    <div
      className={cx(
        'flex flex-col gap-2',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <h1 className="text-title-3 text-label-normal font-bold tracking-[-0.1944px]">{title}</h1>
      {description && (
        <p className="text-body-1-reading text-neutral-60 leading-6 tracking-[0.0144px] text-pretty whitespace-pre-line [font-feature-settings:'ss10']">
          {description}
        </p>
      )}
    </div>
  );
}
