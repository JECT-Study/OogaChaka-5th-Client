'use client';

import { IconButton, MoreVertical } from '@/components';
import { usePopover } from '@/hook/usePopover';
import type { KebabMenuItem } from '@/types/market/types';

interface IMarketKebabMenuProps {
  items: KebabMenuItem[];
  label?: string;
}

export default function MarketKebabMenu({ items, label = '더보기 메뉴' }: IMarketKebabMenuProps) {
  const { containerRef, isOpen, toggle, close } = usePopover();

  return (
    <div ref={containerRef} className="relative">
      <IconButton
        icon={MoreVertical}
        label={label}
        iconSize={20}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={toggle}
      />

      {isOpen && (
        <div
          role="menu"
          className="font-pretendard bg-static-white shadow-ds-small absolute top-10 right-0 z-30 flex flex-col items-center justify-center rounded-sm p-3 [font-feature-settings:'ss10']"
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                close();
                item.onSelect();
              }}
              className="text-label-alternative hover:bg-primary-subtle hover:text-label-normal active:bg-primary-subtle active:text-label-normal focus-visible:bg-primary-subtle focus-visible:text-label-normal flex w-full items-center justify-center rounded-[4px] bg-transparent px-2 py-1.5 text-[12px] leading-[1.273] font-medium tracking-[0.0408px] whitespace-nowrap transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
