'use client';

import { useState } from 'react';
import ChevronDown from '@/components/Icon/ChevronDown';
import { cx } from '@/components/common/text/Fieldstyles';
import type { ParentHomeMissionItem } from '@/types/mission/types';

interface IHomeMissionSummaryCardProps {
  mission: ParentHomeMissionItem;
  defaultExpanded?: boolean;
}

export default function HomeMissionSummaryCard({
  mission,
  defaultExpanded = false,
}: IHomeMissionSummaryCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isEnded = mission.status === 'ENDED';

  return (
    <article
      className={cx(
        'flex w-full flex-col gap-2 overflow-hidden rounded-lg p-4',
        isEnded ? 'bg-lavender-grey-50' : 'bg-space-indigo-50',
      )}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full flex-col gap-1 text-left"
      >
        <div className="flex w-full items-center justify-between gap-2">
          <span
            className={cx(
              "py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]",
              isEnded ? 'text-lavender-grey-500' : 'text-space-indigo-600',
            )}
          >
            {mission.badge}
          </span>
          <span className="flex size-6 shrink-0 items-center justify-center">
            <ChevronDown
              size={14}
              className={cx(
                'transition-transform duration-200',
                isEnded
                  ? 'text-lavender-grey-300'
                  : expanded
                    ? 'text-space-indigo-400'
                    : 'text-wisteria-blue-300',
                expanded && 'rotate-180',
              )}
              aria-hidden
            />
          </span>
        </div>

        <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
          {mission.title}
        </h3>

        {expanded && mission.description && (
          <p className="text-body-2-reading text-label-neutral pt-0.5 [font-feature-settings:'ss10']">
            {mission.description}
          </p>
        )}
      </button>

      {expanded && mission.caption && (
        <p className="text-caption-2 text-label-alternative [font-feature-settings:'ss10'] font-medium">
          {mission.caption}
        </p>
      )}
    </article>
  );
}
