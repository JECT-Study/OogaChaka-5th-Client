'use client';

import { useState } from 'react';
import { cx } from '@/components/common/text/Fieldstyles';
import { ACCESSORY_IMAGE, CHARACTER_MESSAGES } from '@/constants/character';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import type { Accessory } from '@/types/child/character';

type WardrobeCarouselProps = {
  accessories: Accessory[];
  equippedId: number | null;
  disabled?: boolean;
  onToggle: (accessory: Accessory) => void;
};

function AccessoryImage({ accessory }: { accessory: Accessory }) {
  const [broken, setBroken] = useState(false);
  const serverImage = useProtectedImageUrl(accessory.kind ? null : accessory.imageUrl);
  const src = accessory.kind ? ACCESSORY_IMAGE[accessory.kind] : serverImage;
  if (broken || !src) {
    return <span className="text-label-1-normal text-label-neutral">{accessory.name}</span>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      draggable={false}
      onError={() => setBroken(true)}
      className="max-h-[70px] max-w-[80px] -rotate-15 object-contain select-none"
    />
  );
}

export default function WardrobeCarousel({
  accessories,
  equippedId,
  disabled,
  onToggle,
}: WardrobeCarouselProps) {
  if (accessories.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-8 text-center [font-feature-settings:'ss10']">
        <p className="text-headline-1-normal text-label-normal">
          {CHARACTER_MESSAGES.wardrobeEmptyTitle}
        </p>
        <p className="text-body-1-reading text-label-assistive">
          {CHARACTER_MESSAGES.wardrobeEmptyDescription}
        </p>
      </div>
    );
  }

  return (
    <ul className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
      {accessories.map((accessory) => {
        const equipped = accessory.accessoryId === equippedId;
        return (
          <li key={accessory.accessoryId} className="shrink-0">
            <button
              type="button"
              aria-pressed={equipped}
              aria-label={CHARACTER_MESSAGES.equipAriaLabel(accessory.name, equipped)}
              disabled={disabled}
              onClick={() => onToggle(accessory)}
              className={cx(
                'relative flex size-[100px] items-center justify-center overflow-hidden rounded-[20px] border-[1.5px] p-2.5 transition-transform active:scale-95 disabled:opacity-60',
                equipped
                  ? 'border-line-solid-neutral bg-princeton-orange-10 shadow-[inset_3px_-3px_6.9px_0_var(--color-lavender-grey-10),inset_-3px_5px_6.9px_0_var(--color-secondary-rest)]'
                  : 'border-line-normal-alternative bg-background-elevated-normal',
              )}
            >
              <AccessoryImage accessory={accessory} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
