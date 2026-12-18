'use client';

import { ChevronDown } from '@/components';
import { CHARACTER_MESSAGES } from '@/constants/character';

type EvolutionNoticeProps = {
  open: boolean;
  message: string;
  onClose: () => void;
};

export default function EvolutionNotice({ open, message, onClose }: EvolutionNoticeProps) {
  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="bg-common-100/64 fixed inset-0 z-50 flex items-end justify-center px-5 pb-[calc(108px+env(safe-area-inset-bottom,0px))]"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label={message}
        className="bg-princeton-orange-10 relative w-full max-w-[335px] rounded-[24px] px-6 py-7 text-center"
      >
        <button
          type="button"
          aria-label={CHARACTER_MESSAGES.closeNotice}
          onClick={onClose}
          className="absolute top-4 right-5 flex size-6 items-center justify-center"
        >
          <ChevronDown size={14} color="var(--color-saffron-400)" />
        </button>
        <p className="text-headline-1-normal text-label-normal whitespace-pre-line [font-feature-settings:'ss10']">
          {message}
        </p>
      </div>
    </div>
  );
}
