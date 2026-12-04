'use client';

import type { CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import { MISSION_REQUEST_MESSAGES } from '@/constants';
import type { MissionRequestItem } from '@/types/mission/types';

interface IMissionRequestCardProps {
  request: MissionRequestItem;
  onSelectDetail?: (request: MissionRequestItem) => void;
}

const DETAIL_BUTTON_STYLE = {
  '--button-bg': 'var(--color-neutral-5)',
  '--button-text': 'var(--color-label-neutral)',
  '--button-pressed-bg': 'var(--color-neutral-10)',
  '--button-pressed-text': 'var(--color-label-neutral)',
  '--button-focused-bg': 'var(--color-neutral-10)',
  '--button-focused-text': 'var(--color-label-neutral)',
} as CSSProperties;

export default function MissionRequestCard({ request, onSelectDetail }: IMissionRequestCardProps) {
  return (
    <article className="flex w-full flex-col gap-3">
      <time className="text-caption-2 text-label-assistive [font-feature-settings:'ss10'] font-medium">
        {request.requestedAt}
      </time>

      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="text-body-1-normal text-label-normal truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {request.title}
          </h3>

          <div className="flex items-center gap-2">
            <span className="bg-primary-subtle text-primary-strong inline-flex items-center justify-center rounded-sm px-2.5 py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px] whitespace-nowrap">
              {MISSION_REQUEST_MESSAGES.pointLabel}
            </span>
            <span className="text-label-neutral font-['Google_Sans_Flex',Pretendard,sans-serif] text-[14px] leading-[1.5] font-semibold tracking-[-0.2926px]">
              {request.points.toLocaleString()}P
            </span>
          </div>
        </div>

        <Button
          size="small"
          variant="neutral"
          appearance="filled"
          style={DETAIL_BUTTON_STYLE}
          className="font-medium"
          onClick={() => onSelectDetail?.(request)}
        >
          {MISSION_REQUEST_MESSAGES.detailAction}
        </Button>
      </div>
    </article>
  );
}
