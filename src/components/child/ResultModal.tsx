'use client';

import type { CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import Thumbnail from '@/components/common/Thumnail';

type ResultModalProps = {
  open: boolean;
  title: string;
  description: string;
  actionLabel: string;
  appearance?: 'outlined' | 'filled';
  imageSrc?: string | null;
  onAction: () => void;
  onClose?: () => void;
};

const OUTLINED_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-strong)',
  '--button-border': 'var(--color-periwinkle-400)',
  borderWidth: '1.5px',
} as CSSProperties;

export default function ResultModal({
  open,
  title,
  description,
  actionLabel,
  appearance = 'outlined',
  imageSrc,
  onAction,
  onClose,
}: ResultModalProps) {
  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
      className="bg-common-100/64 fixed inset-0 z-50 flex items-center justify-center px-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="child-result-title"
        className="bg-common-0 flex max-h-[calc(100dvh-40px)] w-full max-w-[335px] flex-col gap-6 overflow-y-auto rounded-[24px] p-5 [font-feature-settings:'ss10']"
      >
        <Thumbnail src={imageSrc} alt="" width="100%" className="aspect-[293/195] rounded-[16px]" />
        <div className="flex flex-col gap-3 text-center">
          <h2 id="child-result-title" className="text-heading-2 text-label-normal font-bold">
            {title}
          </h2>
          <p className="text-body-1-reading text-label-assistive text-pretty">{description}</p>
        </div>
        <Button
          size="large"
          width="100%"
          appearance={appearance === 'outlined' ? 'outlined' : 'filled'}
          style={appearance === 'outlined' ? OUTLINED_STYLE : undefined}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}
