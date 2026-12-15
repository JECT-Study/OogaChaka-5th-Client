'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Empty, snackbar } from '@/components';
import {
  CharacterAvatar,
  EvolutionNotice,
  WardrobeCarousel,
  type CharacterAvatarHandle,
} from '@/components/character';
import { GrowthCard } from '@/components/child';
import { CHARACTER_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useEquipAccessory, useEvolveCharacter, useGetCharacter } from '@/service/child';
import type { Accessory } from '@/types/child/character';

export default function ChildCharacterPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const { data, isPending, isError, refetch } = useGetCharacter();
  const equip = useEquipAccessory();
  const evolve = useEvolveCharacter();
  const avatarRef = useRef<CharacterAvatarHandle>(null);
  const evolvingRef = useRef(false);
  const [notice, setNotice] = useState<string | null>(null);

  const canEvolve =
    !!data && data.nextStageName !== null && data.currentXp >= data.targetXp;

  useEffect(() => {
    if (!data || !canEvolve || evolvingRef.current || !data.nextStageName) return;
    evolvingRef.current = true;
    const { nickname, nextStageName } = data;

    void (async () => {
      await avatarRef.current?.playEvolution().catch(() => undefined);
      try {
        await evolve.mutateAsync();
        setNotice(CHARACTER_MESSAGES.evolved(nickname, nextStageName));
      } finally {
        evolvingRef.current = false;
      }
    })();
  }, [canEvolve, data, evolve]);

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
    equip.mutate(next, {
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
        growth={{ ...data, equippedAccessory: equipped?.kind ?? null }}
        character={
          <CharacterAvatar
            ref={avatarRef}
            stage={data.stage}
            accessory={equipped?.kind ?? null}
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
