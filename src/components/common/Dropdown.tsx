'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx, ChevronDown } from '@/components';

export type DropdownVariant = 'neutral' | 'positive' | 'negative';

export interface DropdownItem {
  id: string | number;
  label: string;
}

export interface IDropdownProps {
  active?: boolean;
  variant?: DropdownVariant;
  label?: string;
  list?: DropdownItem[];
  value?: string | number;
  onChange?: (value: string) => void;
  icon?: ReactNode;
}

const VARIANT_STYLES: Record<DropdownVariant, string> = {
  neutral: 'text-label-neutral border-line-normal-normal',
  positive: 'text-label-neutral border-line-solid-primary',
  negative: 'text-label-neutral border-status-border-danger',
};

export default function Dropdown({
  active = false,
  variant = 'neutral',
  label = '진행중',
  list = [],
  value,
  onChange,
  icon,
  ...props
}: IDropdownProps) {
  const [open, setOpen] = useState(false);
  const [internalSelected, setInternalSelected] = useState<string | number>(
    value ?? list[0]?.id ?? '',
  );
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedValue = value !== undefined ? value : internalSelected;
  const currentLabel =
    list.find((item) => String(item.id) === String(selectedValue))?.label ?? label;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (newVal: string | number) => {
    const nextValue = String(newVal);
    setInternalSelected(nextValue);
    onChange?.(nextValue);
    setOpen(false);
  };

  const canOpen = active && list.length > 0;

  return (
    <div ref={containerRef} className="relative inline-flex" {...props}>
      <button
        type="button"
        disabled={!active}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-focus={active ? 'True' : 'False'}
        onClick={() => {
          if (canOpen) setOpen((prev) => !prev);
        }}
        className={cx(
          'text-body-1-reading bg-static-white shadow-ds-xsmall relative inline-flex h-10 min-w-24 items-center justify-between gap-3 rounded-md border-[1.5px] px-3 py-2 disabled:cursor-not-allowed',
          !active ? 'text-label-disabled border-line-normal-alternative' : VARIANT_STYLES[variant],
        )}
      >
        <span className="line-clamp-1">{currentLabel}</span>
        <span
          className={cx(
            'flex size-6 shrink-0 items-center justify-center transition-transform duration-200',
            open && 'rotate-180',
          )}
        >
          {icon ?? (
            <ChevronDown
              size={14}
              className={!active ? 'text-label-disabled' : 'text-label-alternative'}
            />
          )}
        </span>
      </button>

      {open && canOpen && (
        <ul
          role="listbox"
          className="font-pretendard bg-static-white shadow-ds-small absolute top-full right-0 z-30 mt-2 flex min-w-full flex-col items-center justify-center rounded-sm p-3 [font-feature-settings:'ss10']"
        >
          {list.map((item) => {
            const isSelected = String(item.id) === String(selectedValue);
            return (
              <li key={item.id} role="option" aria-selected={isSelected} className="w-full">
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={cx(
                    'flex w-full items-center justify-center rounded-[4px] px-2 py-1.5 text-[12px] leading-[1.273] font-medium tracking-[0.0408px] whitespace-nowrap transition-colors focus-visible:outline-none',
                    isSelected
                      ? 'bg-primary-subtle text-label-normal'
                      : 'text-label-alternative hover:bg-primary-subtle hover:text-label-normal active:bg-primary-subtle active:text-label-normal',
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
