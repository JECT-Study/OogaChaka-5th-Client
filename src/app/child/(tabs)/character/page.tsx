'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CharacterStage } from '@/types/child/character';
import { ChevronDown, Empty, snackbar } from '@/components';
import {
  CharacterAvatar,
  EvolutionNotice,
  WardrobeCarousel,
  type CharacterAvatarHandle,
} from '@/components/character';
import { GrowthCard } from '@/components/child';
import { CHARACTER_MESSAGES, ROUTES } from '@/constants';
import { CHARACTER_SEEN_STAGE_KEY, CHARACTER_STAGE_NAMES } from '@/constants/character';
import { useRequireRole } from '@/hook/useRequireRole';
import { useEquipAccessory, useGetCharacter } from '@/service/child';
import type { Accessory } from '@/types/child/character';

function readSeenStage(): CharacterStage | null {
  try {
    const value = Number(localStorage.getItem(CHARACTER_SEEN_STAGE_KEY));
    return value >= 1 && value <= 4 ? (value as CharacterStage) : null;
  } catch {
    return null;
  }
}

function writeSeenStage(stage: CharacterStage) {
  try {
    localStorage.setItem(CHARACTER_SEEN_STAGE_KEY, String(stage));
  } catch {
    return;
  }
}

export default function ChildCharacterPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { data, isPending, isError, refetch } = useGetCharacter();
  const equip = useEquipAccessory();
  const avatarRef = useRef<CharacterAvatarHandle>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [shownStage, setShownStage] = useState<CharacterStage | null>(null);
  const [evolveFrom, setEvolveFrom] = useState<CharacterStage | null>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (!data || evolveFrom !== null) return;
    const seen = readSeenStage();
    if (seen === null || seen >= data.stage) {
      writeSeenStage(data.stage);
      setShownStage(data.stage);
      return;
    }
    const from = (data.stage - 1) as CharacterStage;
    setShownStage(from);
    setEvolveFrom(from);
  }, [data, evolveFrom]);

  useEffect(() => {
    if (!data || evolveFrom === null || shownStage !== evolveFrom || playedRef.current) return;
    playedRef.current = true;
    const { nickname, stage } = data;
    void (async () => {
      await avatarRef.current?.playEvolution().catch(() => undefined);
      writeSeenStage(stage);
      setShownStage(stage);
      setNotice(CHARACTER_MESSAGES.evolved(nickname, CHARACTER_STAGE_NAMES[stage]));
    })();
  }, [data, evolveFrom, shownStage]);

  if (!allowed) return null;

  if (isError && !data) {
    return (
      <div className="-mx-5 flex flex-1 items-center">
        <Empty
          title={CHARACTER_MESSAGES.loadFailed}
          actionLabel={CHARACTER_MESSAGES.retry}
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  if (isPending || !data) return null;

  const equipped = data.accessories.find((item) => item.accessoryId === data.equippedAccessoryId);

  function handleToggle(accessory: Accessory) {
    const next = accessory.accessoryId === data?.equippedAccessoryId ? null : accessory.accessoryId;
    equip.mutate({ slot: accessory.equipSlot, inventoryId: next }, {
      onError: () =>
        snackbar(CHARACTER_MESSAGES.equipFailed, { message: false, position: 'bottom-center' }),
    });
  }

  return (
    <div className="pt-safe flex flex-col gap-6 pb-6 [font-feature-settings:'ss10']">
      <h1 className="text-label-strong py-2 text-[22px] leading-[1.364] font-semibold tracking-[-0.0946px]">
        {CHARACTER_MESSAGES.title}
      </h1>

      <GrowthCard
        growth={{ ...data, equippedAccessory: equipped ?? null }}
        character={
          <CharacterAvatar
            ref={avatarRef}
            stage={shownStage ?? data.stage}
            accessory={equipped ?? null}
            alt={data.stageName}
          />
        }
      />

      <button
        type="button"
        onClick={() => router.push(ROUTES.child.gacha)}
        className="bg-space-indigo-100 border-space-indigo-200 flex h-12 items-center justify-between rounded-[8px] border px-5 transition-opacity active:opacity-80"
      >
        <span className="text-body-2-normal text-space-indigo-800 flex items-center gap-2">
          {CHARACTER_MESSAGES.gachaEntry}
          <span
            aria-hidden
            className="inline-block h-[22px] w-3 rounded-full bg-linear-to-b from-[#c6d2ff] to-[#6167f3]"
          />
        </span>
        <ChevronDown size={14} className="text-space-indigo-400 -rotate-90" />
      </button>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading-2 text-label-normal">{CHARACTER_MESSAGES.wardrobeTitle}</h2>
        <WardrobeCarousel
          accessories={data.accessories}
          equippedId={data.equippedAccessoryId}
          disabled={equip.isPending}
          onToggle={handleToggle}
        />
      </section>

      <EvolutionNotice open={notice !== null} message={notice ?? ''} onClose={() => setNotice(null)} />
    </div>
  );
}
