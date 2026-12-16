'use client';

interface IToggleSwitchProps {
  checked: boolean;
  onChange: (nextChecked: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}

export default function ToggleSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: IToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="flex h-[44px] w-[52px] shrink-0 cursor-pointer items-center [-webkit-tap-highlight-color:transparent] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        className={`relative inline-flex h-[32px] w-[52px] items-center rounded-full p-[3px] transition-colors ${
          checked ? 'bg-primary-strong' : 'bg-interaction-inactive'
        }`}
      >
        <span
          className={`bg-static-white block size-[26px] rounded-full shadow-[0px_1px_2px_rgba(15,15,15,0.18)] transition-transform ${
            checked ? 'translate-x-[20px]' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  );
}
