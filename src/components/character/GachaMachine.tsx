'use client';

import type { AnimationItem } from 'lottie-web/build/player/lottie_light';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { GACHA_LOTTIE_PATH, GACHA_MESSAGES } from '@/constants/character';

export type GachaMachineHandle = {
  play: () => void;
  reset: () => void;
};

type GachaMachineProps = {
  onComplete: () => void;
  onLoadError?: () => void;
};

const GachaMachine = forwardRef<GachaMachineHandle, GachaMachineProps>(function GachaMachine(
  { onComplete, onLoadError },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onLoadErrorRef = useRef(onLoadError);
  onCompleteRef.current = onComplete;
  onLoadErrorRef.current = onLoadError;

  useEffect(() => {
    let disposed = false;
    let animation: AnimationItem | null = null;

    void import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
      if (disposed || !containerRef.current) return;
      animation = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: GACHA_LOTTIE_PATH,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
      });
      animation.addEventListener('DOMLoaded', () => animation?.goToAndStop(0, true));
      animation.addEventListener('complete', () => onCompleteRef.current());
      animation.addEventListener('data_failed', () => onLoadErrorRef.current?.());
      animationRef.current = animation;
    });

    return () => {
      disposed = true;
      animation?.destroy();
      animationRef.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => animationRef.current?.goToAndPlay(0, true),
    reset: () => animationRef.current?.goToAndStop(0, true),
  }));

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={GACHA_MESSAGES.machineAriaLabel}
      className="mx-auto h-[442px] w-[300px] max-w-full"
    />
  );
});

export default GachaMachine;
