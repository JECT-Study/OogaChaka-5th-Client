import StepCheck from '@/components/Icon/StepCheck';

type AgreementCheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

export default function AgreementCheckbox({
  label,
  checked,
  onChange,
  disabled,
}: AgreementCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="flex w-full items-start gap-2 text-left disabled:cursor-not-allowed"
    >
      <span className="flex shrink-0 items-center pt-0.5">
        <StepCheck
          size={18}
          color={checked ? 'var(--color-primary-strong)' : 'var(--color-neutral-40)'}
          aria-hidden
        />
      </span>
      <span className="text-label-1-reading text-label-neutral flex-1 [font-feature-settings:'ss10'] tracking-[0.028px]">
        {label}
      </span>
    </button>
  );
}
