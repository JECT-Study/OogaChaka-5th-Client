import type { ReactNode } from 'react';
import OnboardingProgress from './OnboardingProgress';

type OnboardingHeaderProps = {
  progress: number;
  children?: ReactNode;
};

export default function OnboardingHeader({ progress, children }: OnboardingHeaderProps) {
  return (
    <header className="pt-safe shrink-0">
      <div className="flex flex-col gap-3 pt-5">
        <OnboardingProgress value={progress} />
        {children}
      </div>
    </header>
  );
}
