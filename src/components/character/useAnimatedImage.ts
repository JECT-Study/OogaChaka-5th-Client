'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const blobCache = new Map<string, Promise<Blob>>();

function loadBlob(src: string) {
  let pending = blobCache.get(src);
  if (!pending) {
    pending = fetch(src).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.blob();
    });
    pending.catch(() => blobCache.delete(src));
    blobCache.set(src, pending);
  }
  return pending;
}

export function preloadAnimatedImage(src: string) {
  void loadBlob(src).catch(() => undefined);
}

// 애니메이션 WebP를 처음 프레임부터 한 번 재생한다. 같은 주소라도 매번 새 Blob URL로 띄워야 처음부터 다시 재생된다.
export function useAnimatedImage() {
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urlRef = useRef<string | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setPlayingSrc(null);
  }, []);

  const play = useCallback(
    async (src: string, durationMs: number) => {
      const blob = await loadBlob(src);
      stop();
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setPlayingSrc(url);
      return new Promise<void>((resolve) => {
        timerRef.current = setTimeout(() => {
          stop();
          resolve();
        }, durationMs);
      });
    },
    [stop],
  );

  useEffect(() => stop, [stop]);

  return { playingSrc, play, isPlaying: playingSrc !== null };
}
