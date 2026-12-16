'use client';

import { useEffect, useId, type ReactNode } from 'react';

type OnboardingSheetProps = {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  footer?: ReactNode;
  children: ReactNode;
};

export default function OnboardingSheet({
  open,
  title,
  description,
  onClose,
  footer,
  children,
}: OnboardingSheetProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="bg-common-100/64 fixed inset-0 z-50 flex items-end justify-center"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-common-0 flex max-h-[85dvh] w-full flex-col rounded-t-[24px] [font-feature-settings:'ss10']"
      >
        <div className="flex justify-center pt-3 pb-4">
          <span aria-hidden="true" className="bg-neutral-15 h-1 w-10 rounded-xs" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5">
          <h2
            id={titleId}
            className="text-title-3 text-label-normal font-bold tracking-[-0.1944px]"
          >
            {title}
          </h2>
          {description && (
            <p className="text-body-2-reading text-neutral-60 tracking-[0.021px]">{description}</p>
          )}
          {children}
        </div>

        {footer && (
          <div className="px-5 pt-2 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">{footer}</div>
        )}
      </div>
    </div>
  );
}
