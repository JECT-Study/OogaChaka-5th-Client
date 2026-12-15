import TextButton from '@/components/common/button/TextButton';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';

type OnboardingTopBarProps = {
  onBack: () => void;
  trailingLabel: string;
  onTrailing: () => void;
  disabled?: boolean;
};

const TEXT_CLASS = 'text-headline-1-normal tracking-[-0.0072px]';

export default function OnboardingTopBar({
  onBack,
  trailingLabel,
  onTrailing,
  disabled,
}: OnboardingTopBarProps) {
  return (
    <div className="flex items-center justify-between">
      <TextButton variant="neutral" className={TEXT_CLASS} disabled={disabled} onClick={onBack}>
        {ONBOARDING_MESSAGES.topBar.back}
      </TextButton>
      <TextButton variant="primary" className={TEXT_CLASS} disabled={disabled} onClick={onTrailing}>
        {trailingLabel}
      </TextButton>
    </div>
  );
}
