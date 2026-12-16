'use client';

import dayjs from 'dayjs';
import type { CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import Thumbnail from '@/components/common/Thumnail';
import { cx } from '@/components/common/text/Fieldstyles';
import { CHILD_HOME_MESSAGES } from '@/constants/child';
import type { ChildHomeMission, ChildMissionStatus } from '@/types/child/types';

const BADGE_STYLES: Record<ChildMissionStatus, string> = {
  IN_PROGRESS: 'bg-primary-subtle text-primary-normal',
  RETRY: 'bg-status-background-danger text-status-foreground-danger',
  PENDING_APPROVAL: 'bg-status-background-warning text-status-foreground-warning',
  SUCCESS: 'bg-status-foreground-positive text-static-white',
  FAILED: 'bg-status-background-danger text-status-foreground-danger',
};

const ENDED: readonly ChildMissionStatus[] = ['SUCCESS', 'FAILED'];

const DETAIL_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

function dueLabel(dueDate: string, ended: boolean) {
  const due = dayjs(dueDate);
  if (ended) return due.format('MM.DD');
  const diff = due.startOf('day').diff(dayjs().startOf('day'), 'day');
  if (diff === 0) return CHILD_HOME_MESSAGES.dDay;
  return diff > 0 ? `D-${diff}` : due.format('MM.DD');
}

type ChildMissionCardProps = {
  mission: ChildHomeMission;
  onSelect: (mission: ChildHomeMission) => void;
};

export default function ChildMissionCard({ mission, onSelect }: ChildMissionCardProps) {
  const ended = ENDED.includes(mission.status);

  return (
    <article
      onClick={() => onSelect(mission)}
      className="active:bg-label-normal/10 -mx-2 flex cursor-pointer flex-col gap-2 rounded-sm px-2 py-1 transition-colors [font-feature-settings:'ss10']"
    >
      <span className="text-caption-2 text-label-assistive font-medium">
        {dueLabel(mission.dueDate, ended)}
      </span>

      <div className="flex h-16 items-center gap-3">
        {ended && (
          <Thumbnail
            src={mission.thumbnailUrl}
            alt=""
            width={100}
            height={64}
            className="aspect-auto rounded-[8px]"
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 pr-3">
          <h3 className="text-body-1-normal text-label-normal truncate tracking-[-0.352px]">
            {mission.title}
          </h3>
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cx(
                'text-caption-2 shrink-0 rounded-[6px] px-1.5 py-1 font-medium whitespace-nowrap',
                BADGE_STYLES[mission.status],
              )}
            >
              {CHILD_HOME_MESSAGES.status[mission.status]}
            </span>
            <p className="text-label-2 text-label-alternative truncate">{mission.description}</p>
          </div>
        </div>

        <Button
          size="small"
          variant="neutral"
          style={DETAIL_BUTTON_STYLE}
          className="shrink-0 font-bold"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(mission);
          }}
        >
          {CHILD_HOME_MESSAGES.detailAction}
        </Button>
      </div>
    </article>
  );
}
