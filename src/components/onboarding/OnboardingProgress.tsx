export default function OnboardingProgress({ value }: { value: number }) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);

  return (
    <div
      role="progressbar"
      aria-label="온보딩 진행률"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="bg-neutral-10 h-1.5 w-full overflow-hidden rounded-[3.846px]"
    >
      <div
        className="bg-primary-normal h-full rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
