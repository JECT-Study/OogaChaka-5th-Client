import type { ReactNode } from 'react';
import { CharacterAvatar } from '@/components/character';
import { CHILD_HOME_MESSAGES } from '@/constants/child';
import type { ChildGrowth } from '@/types/child/types';

const PROGRESS_GRADIENT =
  'linear-gradient(90deg, rgb(119, 188, 183) 13.069%, rgb(206, 239, 236) 77.913%, rgb(127, 201, 195) 90.479%, rgb(63, 99, 96) 130.69%)';

type GrowthCardProps = {
  growth: Pick<
    ChildGrowth,
    | 'nickname'
    | 'stage'
    | 'stageName'
    | 'equippedAccessory'
    | 'currentXp'
    | 'targetXp'
    | 'nextLevel'
    | 'remainingMissions'
  >;
  character?: ReactNode;
};

export default function GrowthCard({ growth, character }: GrowthCardProps) {
  const percent = Math.min(
    100,
    Math.max(0, Math.round((growth.currentXp / Math.max(growth.targetXp, 1)) * 100)),
  );

  return (
    <section className="relative isolate overflow-hidden rounded-[16px] p-6 [font-feature-settings:'ss10']">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-[#8bc884cc] to-[#0caaf3cc]" />
        <div className="bg-common-100/64 absolute inset-0" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0f0f0f75] to-[#17171900] mix-blend-overlay" />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <p className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-headline-1-normal text-static-white">{growth.nickname}</span>
            <span className="text-cool-neutral-20 text-[12px] leading-[1.333] font-semibold tracking-[0.036px]">
              · {growth.stageName}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <span className="bg-space-indigo-100 text-label-1-reading text-lavender-grey-700 rounded-[8px] px-2 py-1">
              {CHILD_HOME_MESSAGES.xpLabel}
            </span>
            <p className="font-['Google_Sans_Flex',Pretendard,sans-serif] text-[20px] leading-[1.5] font-semibold tracking-[-0.4px]">
              <span className="text-accent-background-lime">{growth.currentXp}</span>
              <span className="text-interaction-inactive"> / {growth.targetXp} XP</span>
            </p>
          </div>
        </div>

        <div className="flex h-[229px] items-center justify-center">
          {character ?? (
            <CharacterAvatar
              stage={growth.stage}
              accessory={growth.equippedAccessory}
              alt={growth.stageName}
            />
          )}
        </div>

        <div className="flex flex-col gap-3">
          {growth.remainingMissions !== null && (
            <p className="text-static-white/64 text-[12px] leading-[1.333] font-semibold tracking-[0.036px]">
              {CHILD_HOME_MESSAGES.nextLevelHint(growth.nextLevel, growth.remainingMissions)}
            </p>
          )}
          <div
            role="progressbar"
            aria-valuenow={growth.currentXp}
            aria-valuemin={0}
            aria-valuemax={growth.targetXp}
            aria-label={`${growth.nickname} 경험치`}
            className="bg-primary-subtle h-1.5 overflow-hidden rounded-[4px]"
          >
            <div
              className="h-full transition-[width] duration-300"
              style={{ width: `${percent}%`, backgroundImage: PROGRESS_GRADIENT }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
