'use client';

import { useId, useRef, useState, type ChangeEvent } from 'react';
import { cx } from '@/components/common/text/Fieldstyles';
import { hangulToQwerty } from '@/lib/hangulToQwerty';

type CodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  length: number;
  error?: boolean;
  disabled?: boolean;
  ariaLabel: string;
  describedBy?: string;
};

export default function CodeInput({
  value,
  onChange,
  length,
  error = false,
  disabled = false,
  ariaLabel,
  describedBy,
}: CodeInputProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const cursorIndex = Math.min(value.length, length - 1);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(
      hangulToQwerty(event.target.value)
        .replace(/[^0-9a-zA-Z]/g, '')
        .toUpperCase()
        .slice(0, length),
    );
  }

  return (
    <div className="relative flex gap-1" onClick={() => inputRef.current?.focus()}>
      {Array.from({ length }, (_, index) => {
        const digit = value[index];
        const highlighted = Boolean(digit) || (focused && index === cursorIndex);
        return (
          <span
            key={index}
            aria-hidden="true"
            className={cx(
              'flex h-15 w-[36.5px] items-center justify-center rounded-md p-3 transition-colors',
              error
                ? 'border-status-foreground-danger bg-status-background-danger border-2'
                : highlighted
                  ? 'border-primary-strong bg-primary-subtle border-2'
                  : 'border-line-normal-normal border-[1.5px] bg-transparent',
            )}
          >
            <span className="text-headline-1-normal text-label-neutral tracking-[-0.0072px]">
              {digit ?? ''}
            </span>
          </span>
        );
      })}

      <input
        ref={inputRef}
        id={inputId}
        type="text"
        inputMode="text"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
        autoComplete="one-time-code"
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={error || undefined}
        aria-describedby={describedBy}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 h-full w-full cursor-pointer text-transparent caret-transparent opacity-0"
      />
    </div>
  );
}
