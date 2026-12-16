import StepCheck from '@/components/Icon/StepCheck';
import { cx } from '@/components/common/text/Fieldstyles';

type InviteProgressTrackerProps = {
  steps: readonly string[];
  activeIndex: number;
  completed?: boolean;
};

const STEP_PITCH = 48;

function StepIcon({ state }: { state: 'done' | 'current' | 'upcoming' }) {
  if (state === 'done') {
    return (
      <span className="bg-primary-normal flex size-5 items-center justify-center rounded-sm">
        <StepCheck size={12} color="var(--color-static-white)" aria-hidden />
      </span>
    );
  }
  return (
    <span
      className={cx(
        'bg-static-white size-5 rounded-sm',
        state === 'current'
          ? 'border-primary-strong border-3'
          : 'border-line-solid-normal border-[1.5px]',
      )}
    />
  );
}

export default function InviteProgressTracker({
  steps,
  activeIndex,
  completed = false,
}: InviteProgressTrackerProps) {
  const lastIndex = steps.length - 1;

  return (
    <div className="flex justify-center">
      <ol className="relative flex flex-col gap-7">
        <span
          aria-hidden="true"
          className="bg-line-solid-normal absolute top-2.5 left-[9.25px] w-[1.5px]"
          style={{ height: lastIndex * STEP_PITCH }}
        />
        <span
          aria-hidden="true"
          className="bg-primary-normal absolute top-2.5 left-[9.25px] w-[1.5px] transition-[height] duration-500"
          style={{ height: activeIndex * STEP_PITCH }}
        />

        {steps.map((label, index) => {
          const isActive = index === activeIndex;
          const state =
            index < activeIndex || (isActive && completed)
              ? 'done'
              : isActive
                ? 'current'
                : 'upcoming';

          return (
            <li
              key={label}
              aria-current={isActive ? 'step' : undefined}
              className={cx(
                'relative flex items-center gap-3 transition-opacity duration-300',
                !isActive && 'opacity-35',
              )}
            >
              <StepIcon state={state} />
              <span
                className={cx(
                  'leading-6 whitespace-nowrap [font-feature-settings:"ss10"]',
                  isActive
                    ? 'text-body-1-normal text-label-normal tracking-[-0.352px]'
                    : 'text-body-1-reading text-neutral-60 tracking-[0.0144px]',
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
