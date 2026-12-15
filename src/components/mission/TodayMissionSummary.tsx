import Image from 'next/image';
import MissionTitle from '@/components/common/mission/MissionTitle';
import { PARENT_HOME_MESSAGES } from '@/constants';
import type { ChildGrowthSummary, TodayMissionStats } from '@/types/mission/types';

interface ITodayMissionSummaryProps {
  stats: TodayMissionStats;
  growth: ChildGrowthSummary;
}

const PROGRESS_BAR_GRADIENT =
  'linear-gradient(90deg, rgb(119, 188, 183) 13.069%, rgb(206, 239, 236) 77.913%, rgb(127, 201, 195) 90.479%, rgb(63, 99, 96) 130.69%)';

export default function TodayMissionSummary({ stats, growth }: ITodayMissionSummaryProps) {
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((growth.currentXp / Math.max(growth.targetXp, 1)) * 100)),
  );

  return (
    <section className="bg-lavender-grey-50 -mx-5 flex flex-col gap-5 px-5 py-6">
      <div className="flex flex-col gap-5">
        <MissionTitle title={PARENT_HOME_MESSAGES.todayTitle} count={stats.totalCount} />

        <div className="bg-static-white flex w-full items-center overflow-hidden rounded-md drop-shadow-[0_6px_5px_rgba(143,143,143,0.08),0_16px_12px_rgba(143,143,143,0.04)]">
          <div className="flex flex-1 flex-col items-center justify-center gap-1 py-[17px] text-center [font-feature-settings:'ss10'] text-[14px] leading-[1.429] tracking-[0.028px]">
            <span className="text-lavender-grey-900 font-bold">{stats.completedCount}</span>
            <span className="text-label-alternative font-medium">
              {PARENT_HOME_MESSAGES.completedLabel}
            </span>
          </div>

          <div aria-hidden className="bg-line-normal-alternative h-10 w-px shrink-0" />

          <div className="flex flex-1 flex-col items-center justify-center gap-1 py-[17px] text-center [font-feature-settings:'ss10'] text-[14px] leading-[1.429] tracking-[0.028px]">
            <span className="text-lavender-grey-900 font-bold">{stats.incompleteCount}</span>
            <span className="text-label-alternative font-medium">
              {PARENT_HOME_MESSAGES.incompleteLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col gap-1">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
                {growth.childName}
              </span>
              <span className="text-cool-neutral-30 inline-flex items-center gap-0.5 text-[10px] leading-[1.5] font-medium tracking-[-0.18px]">
                <span aria-hidden className="font-semibold">
                  ·
                </span>
                <span>{growth.characterStage}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-space-indigo-100 text-lavender-grey-700 text-caption-2 inline-flex items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] font-medium">
                {PARENT_HOME_MESSAGES.xpLabel}
              </span>
              <p className="font-['Google_Sans_Flex',Pretendard,sans-serif] text-[14px] leading-[1.5] font-semibold tracking-[-0.2926px] whitespace-nowrap">
                <span className="text-lavender-grey-700">{growth.currentXp} </span>
                <span className="text-label-assistive">/ {growth.targetXp} XP</span>
              </p>
            </div>
          </div>

          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-md">
            <div className="relative h-[69px] w-[46px] drop-shadow-[0_3px_5px_rgba(169,152,124,0.25)]">
              <Image
                src={growth.characterImageUrl}
                alt={growth.characterStage}
                width={46}
                height={69}
                priority
                className="h-[69px] w-[46px] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2">
          <p className="text-caption-2 text-label-alternative [font-feature-settings:'ss10'] font-medium opacity-65">
            {growth.nextLevelHint}
          </p>
          <div
            role="progressbar"
            aria-valuenow={growth.currentXp}
            aria-valuemin={0}
            aria-valuemax={growth.targetXp}
            aria-label={`${growth.childName} 경험치`}
            className="bg-neutral-10 h-[6px] w-full overflow-hidden rounded-[4px]"
          >
            <div
              className="h-full rounded-[4px] transition-[width] duration-300"
              style={{ width: `${progressPercent}%`, backgroundImage: PROGRESS_BAR_GRADIENT }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
