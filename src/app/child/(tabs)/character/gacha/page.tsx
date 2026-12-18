'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { snackbar } from '@/components';
import {
  GachaMachine,
  GachaResultModal,
  type GachaMachineHandle,
} from '@/components/character';
import Button from '@/components/common/button/Button';
import { GACHA_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useDrawGacha, useEquipAccessory, useGetCharacter } from '@/service/child';
import type { Accessory } from '@/types/child/character';

const DRAW_BUTTON_STYLE = {
  '--button-bg': 'var(--color-periwinkle-50)',
  '--button-text': 'var(--color-primary-strong)',
  '--button-border': 'var(--color-line-normal-normal)',
  borderWidth: '1.5px',
} as CSSProperties;

type Phase = 'idle' | 'playing' | 'result';

export default function GachaPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { data } = useGetCharacter();
  const draw = useDrawGacha();
  const equip = useEquipAccessory();
  const machineRef = useRef<GachaMachineHandle>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [animationDone, setAnimationDone] = useState(false);
  const [result, setResult] = useState<Accessory | null>(null);

  useEffect(() => {
    if (phase === 'playing' && animationDone && result) setPhase('result');
  }, [animationDone, phase, result]);

  if (!allowed) return null;

  const canDraw = data?.canDrawGacha ?? false;

  function reset() {
    machineRef.current?.reset();
    setPhase('idle');
    setAnimationDone(false);
    setResult(null);
  }

  function failDraw() {
    snackbar(GACHA_MESSAGES.drawFailed, { message: false, position: 'bottom-center' });
    reset();
  }

  function handleDraw() {
    if (phase !== 'idle' || !canDraw) return;
    setPhase('playing');
    setAnimationDone(false);
    setResult(null);
    machineRef.current?.play();
    draw.mutate(undefined, {
      onSuccess: ({ accessory }) => setResult(accessory),
      onError: failDraw,
    });
  }

  function handleTryOn() {
    if (!result) return;
    const owned = data?.accessories.find(
      (item) => result.itemId !== undefined && item.itemId === result.itemId,
    );
    if (!owned) {
      router.push(ROUTES.child.character);
      return;
    }
    equip.mutate(
      { slot: owned.equipSlot, inventoryId: owned.accessoryId },
      { onSettled: () => router.push(ROUTES.child.character) },
    );
  }

  return (
    <div className="pt-safe -mx-5 flex min-h-full flex-1 flex-col items-center bg-linear-to-b from-[#2b2d42] from-14% via-[#404568] via-67% to-[#f4d1ae] to-116% px-5 pb-8 [font-feature-settings:'ss10']">
      <h1 className="text-static-white py-2 text-[22px] leading-[1.364] font-semibold tracking-[-0.0946px]">
        {GACHA_MESSAGES.title}
      </h1>
      <p className="text-body-1-normal text-line-solid-neutral mt-4 text-center tracking-[-0.352px]">
        {GACHA_MESSAGES.subtitle}
      </p>

      <div className="mt-2">
        <GachaMachine
          ref={machineRef}
          onComplete={() => setAnimationDone(true)}
          onLoadError={() => phase === 'playing' && failDraw()}
        />
      </div>

      <div className="mt-5 flex h-[60px] w-full max-w-[293px] items-center">
        {phase === 'idle' && (
          <Button
            size="large"
            width="100%"
            appearance="outlined"
            style={DRAW_BUTTON_STYLE}
            disabled={!canDraw}
            onClick={handleDraw}
          >
            {canDraw ? GACHA_MESSAGES.draw : GACHA_MESSAGES.alreadyDrawn}
          </Button>
        )}
      </div>

      <GachaResultModal
        accessory={phase === 'result' ? result : null}
        loading={equip.isPending}
        onTryOn={handleTryOn}
        onClose={reset}
      />
    </div>
  );
}
