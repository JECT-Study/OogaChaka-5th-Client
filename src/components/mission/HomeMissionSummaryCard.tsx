'use client';

import type { CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import { cx } from '@/components/common/text/Fieldstyles';
import { PARENT_HOME_MESSAGES } from '@/constants';
import type {
  ParentHomeMissionItem,
  ParentHomeMissionProgressStatus,
} from '@/types/mission/types';

interface IHomeMissionSummaryCardProps {
  mission: ParentHomeMissionItem;
  onSelectDetail?: (mission: ParentHomeMissionItem) => void;
}

const PROGRESS_BADGE_STYLES: Record<ParentHomeMissionProgressStatus, string> = {
  IN_PROGRESS: 'bg-primary-subtle text-primary-normal',
  PENDING_APPROVAL: 'bg-status-background-warning text-status-foreground-warning',
  SUCCESS: 'bg-status-background-positive text-status-foreground-positive',
  FAILED: 'bg-status-background-danger text-status-foreground-danger',
};

const DETAIL_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

export default function HomeMissionSummaryCard({
  mission,
  onSelectDetail,
}: IHomeMissionSummaryCardProps) {
  const statusLabel = PARENT_HOME_MESSAGES.progressStatus[mission.progressStatus];

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelectDetail?.(mission)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectDetail?.(mission);
        }
      }}
      className="active:bg-label-normal/10 -mx-2 flex w-[calc(100%+16px)] cursor-pointer flex-col gap-2 rounded-sm px-2 py-1 transition-colors"
    >
      <span className="text-caption-2 text-label-assistive [font-feature-settings:'ss10'] font-medium">
        {mission.badge}
      </span>

      <div className="flex h-16 w-full items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
          <h3 className="text-body-1-normal text-label-normal truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {mission.title}
          </h3>

          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cx(
                "text-caption-2 inline-flex shrink-0 items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] font-medium whitespace-nowrap",
                PROGRESS_BADGE_STYLES[mission.progressStatus],
              )}
            >
              {statusLabel}
            </span>
            <p className="text-label-2 text-label-alternative truncate [font-feature-settings:'ss10']">
              {mission.description}
            </p>
          </div>
        </div>

        <Button
          size="small"
          variant="neutral"
          appearance="filled"
          style={DETAIL_BUTTON_STYLE}
          className="shrink-0 font-bold"
          onClick={(e) => {
            e.stopPropagation();
            onSelectDetail?.(mission);
          }}
        >
          {PARENT_HOME_MESSAGES.detailAction}
        </Button>
      </div>
    </article>
  );
}
