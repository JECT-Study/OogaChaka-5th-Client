'use client';

import type { CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import Thumbnail from '@/components/common/Thumnail';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import { MISSION_VERIFY_MESSAGES } from '@/constants';
import type { MissionVerificationItem, MissionVerificationStatus } from '@/types/mission/types';

interface IMissionVerificationCardProps {
  verification: MissionVerificationItem;
  onSelectDetail?: (verification: MissionVerificationItem) => void;
  eager?: boolean;
}

const STATUS_BADGE_STYLES: Record<MissionVerificationStatus, string> = {
  PENDING: 'bg-status-background-warning text-saffron-500',
  RETRY: 'bg-status-background-danger text-cinnabar-500',
  APPROVED: 'bg-twilight-indigo-50 text-twilight-indigo-500',
};

const DETAIL_BUTTON_STYLE = {
  '--button-bg': 'var(--color-neutral-5)',
  '--button-text': 'var(--color-label-neutral)',
  '--button-pressed-bg': 'var(--color-neutral-10)',
  '--button-pressed-text': 'var(--color-label-neutral)',
  '--button-focused-bg': 'var(--color-neutral-10)',
  '--button-focused-text': 'var(--color-label-neutral)',
} as CSSProperties;

export default function MissionVerificationCard({
  verification,
  onSelectDetail,
  eager = false,
}: IMissionVerificationCardProps) {
  const statusLabel = MISSION_VERIFY_MESSAGES.status[verification.status];

  return (
    <article className="flex w-full flex-col gap-2">
      <time className="text-caption-2 text-label-assistive [font-feature-settings:'ss10'] font-medium">
        {verification.submittedAt}
      </time>

      <div className="flex w-full items-center gap-3">
        <Thumbnail
          src={verification.thumbnailUrl}
          alt={verification.title}
          loading={eager ? 'eager' : undefined}
          className="bg-fill-alternative aspect-auto h-16 w-24 rounded-sm"
          fallback={
            <div className="flex size-full items-center justify-center">
              <ThumbnailDefault size={60} background="transparent" aria-hidden />
            </div>
          }
        />

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 className="text-body-1-normal text-label-normal truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {verification.title}
            </h3>

            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`text-caption-2 inline-flex shrink-0 items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] font-medium whitespace-nowrap ${STATUS_BADGE_STYLES[verification.status]}`}
              >
                {statusLabel}
              </span>
              <p className="text-label-2 text-label-alternative truncate [font-feature-settings:'ss10']">
                {verification.description}
              </p>
            </div>
          </div>

          <Button
            size="small"
            variant="neutral"
            appearance="filled"
            style={DETAIL_BUTTON_STYLE}
            className="font-medium"
            onClick={() => onSelectDetail?.(verification)}
          >
            {MISSION_VERIFY_MESSAGES.detailAction}
          </Button>
        </div>
      </div>
    </article>
  );
}
