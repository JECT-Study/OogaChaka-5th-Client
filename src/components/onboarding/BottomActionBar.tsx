import type { CSSProperties } from 'react';
import Button, { type ButtonProps } from '@/components/common/button/Button';

type SecondaryAction = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

type BottomActionBarProps = Omit<ButtonProps, 'size' | 'width' | 'appearance'> & {
  secondaryAction?: SecondaryAction;
};

// Figma Secondary/Rest: Lavender Grey 900
const SECONDARY_STYLE = {
  '--button-bg': 'var(--color-lavender-grey-900)',
  '--button-pressed-bg': 'var(--color-lavender-grey-950)',
  '--button-focused-bg': 'var(--color-lavender-grey-800)',
} as CSSProperties;

// 보조 버튼: Primary-Subtle 배경 + Periwinkle-400 테두리 + Primary-Normal 글자
const OUTLINED_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-normal)',
  '--button-border': 'var(--color-periwinkle-400)',
  '--button-pressed-text': 'var(--color-primary-strong)',
  borderWidth: '1.5px',
} as CSSProperties;

export default function BottomActionBar({
  variant = 'neutral',
  style,
  secondaryAction,
  ...props
}: BottomActionBarProps) {
  return (
    <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col gap-5 bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
      {secondaryAction && (
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          style={OUTLINED_STYLE}
          disabled={secondaryAction.disabled}
          onClick={secondaryAction.onClick}
        >
          {secondaryAction.label}
        </Button>
      )}
      <Button
        size="large"
        variant={variant}
        appearance="filled"
        width="100%"
        style={variant === 'neutral' ? { ...SECONDARY_STYLE, ...style } : style}
        {...props}
      />
    </div>
  );
}
