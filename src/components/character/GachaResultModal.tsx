'use client';

import { useState, type CSSProperties } from 'react';
import Button from '@/components/common/button/Button';
import { ACCESSORY_IMAGE, GACHA_MESSAGES } from '@/constants/character';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import type { Accessory } from '@/types/child/character';

type GachaResultModalProps = {
  accessory: Accessory | null;
  loading?: boolean;
  onTryOn: () => void;
  onClose: () => void;
};

const TRY_ON_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-strong)',
  '--button-border': 'var(--color-line-normal-normal)',
  borderWidth: '1.5px',
} as CSSProperties;

export default function GachaResultModal({
  accessory,
  loading,
  onTryOn,
  onClose,
}: GachaResultModalProps) {
  const [broken, setBroken] = useState(false);
  const serverImage = useProtectedImageUrl(accessory && !accessory.kind ? accessory.imageUrl : null);
  if (!accessory) return null;
  const imageSrc = accessory.kind ? ACCESSORY_IMAGE[accessory.kind] : serverImage;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !loading) onClose();
      }}
      className="bg-common-100/84 fixed inset-0 z-50 flex items-center justify-center px-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gacha-result-title"
        className="bg-common-0 flex w-full max-w-[335px] flex-col gap-6 rounded-[24px] p-5 shadow-[0_0_24px_rgba(255,255,255,0.4)] [font-feature-settings:'ss10']"
      >
        <div className="flex h-[203px] items-center justify-center overflow-hidden rounded-[16px] bg-linear-to-br from-[#262626] to-[#2b2d42]">
          {broken ? (
            <span className="text-heading-2 text-static-white">{accessory.name}</span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc ?? ''}
              alt={accessory.name}
              onError={() => setBroken(true)}
              className="max-h-[150px] max-w-[200px] object-contain"
            />
          )}
        </div>

        <div className="flex flex-col gap-2 text-center">
          <h2 id="gacha-result-title" className="text-title-3 text-label-normal">
            {GACHA_MESSAGES.resultTitle(accessory.name)}
          </h2>
          <p className="text-body-1-reading text-label-assistive line-clamp-2">
            {accessory.description}
          </p>
        </div>

        <Button
          size="large"
          width="100%"
          appearance="outlined"
          style={TRY_ON_STYLE}
          disabled={loading}
          onClick={onTryOn}
        >
          {GACHA_MESSAGES.tryOn}
        </Button>
      </div>
    </div>
  );
}
