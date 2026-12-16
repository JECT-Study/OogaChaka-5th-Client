import Tooltip from '@/components/common/feedback/Tooltip';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';

export default function SignupNudge({ className }: { className?: string }) {
  return (
    <Tooltip
      arrowDirection="bottom"
      className={`bg-accent-foreground-violet! text-static-white! text-caption-2! rounded-xs! px-2.5! py-1.5! font-medium! tracking-[0.0408px]! whitespace-nowrap [font-feature-settings:'ss10'] ${className ?? ''}`}
    >
      {ONBOARDING_MESSAGES.signup.nudge}
    </Tooltip>
  );
}
