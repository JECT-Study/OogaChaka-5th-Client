'use client';

import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import {
  ACCESSORY_IMAGE,
  ACCESSORY_ON_CHARACTER,
  CHARACTER_EVOLUTION,
  CHARACTER_IDLE,
  CHARACTER_MESSAGES,
  CHARACTER_STILL,
} from '@/constants/character';
import type { AccessoryKind, CharacterStage } from '@/types/child/character';
import { preloadAnimatedImage, useAnimatedImage } from './useAnimatedImage';

export type CharacterAvatarHandle = {
  playEvolution: () => Promise<void>;
};

type CharacterAvatarProps = {
  stage: CharacterStage;
  accessory: AccessoryKind | null;
  alt: string;
  size?: number;
};

const CharacterAvatar = forwardRef<CharacterAvatarHandle, CharacterAvatarProps>(
  function CharacterAvatar({ stage, accessory, alt, size = 229 }, ref) {
    const { playingSrc, play, isPlaying } = useAnimatedImage();
    const [evolving, setEvolving] = useState(false);
    const [accessoryBroken, setAccessoryBroken] = useState(false);

    useEffect(() => {
      preloadAnimatedImage(CHARACTER_IDLE[stage].src);
    }, [stage]);

    useEffect(() => setAccessoryBroken(false), [accessory]);

    useImperativeHandle(
      ref,
      () => ({
        playEvolution: async () => {
          const evolution = CHARACTER_EVOLUTION[stage];
          if (!evolution) return;
          setEvolving(true);
          try {
            await play(evolution.src, evolution.durationMs);
          } finally {
            setEvolving(false);
          }
        },
      }),
      [play, stage],
    );

    function handleTap() {
      if (isPlaying) return;
      const idle = CHARACTER_IDLE[stage];
      void play(idle.src, idle.durationMs).catch(() => undefined);
    }

    const placement = accessory ? ACCESSORY_ON_CHARACTER[accessory] : null;
    const showAccessory = accessory && placement && !evolving && !accessoryBroken;

    return (
      <button
        type="button"
        aria-label={CHARACTER_MESSAGES.tapAriaLabel}
        onClick={handleTap}
        disabled={evolving}
        className="relative mx-auto block shrink-0 [-webkit-tap-highlight-color:transparent]"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={playingSrc ?? CHARACTER_STILL[stage]}
          alt={alt}
          width={size}
          height={size}
          draggable={false}
          className="size-full object-contain select-none"
        />
        {showAccessory && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={ACCESSORY_IMAGE[accessory]}
            alt=""
            aria-hidden
            draggable={false}
            onError={() => setAccessoryBroken(true)}
            className="pointer-events-none absolute left-1/2 h-auto select-none"
            style={{
              top: placement.top,
              width: placement.width,
              transform: `translateX(-50%) rotate(${placement.rotate}deg)`,
            }}
          />
        )}
      </button>
    );
  },
);

export default CharacterAvatar;
