'use client';

import { useEffect, useId, useRef } from 'react';
import { useOverlayStore } from '@/store/useOverlayStore';

export function usePopover(customId?: string) {
  const generatedId = useId();
  const popoverId = customId ?? generatedId;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isOpen = useOverlayStore((state) => state.activePopoverId === popoverId);
  const openPopover = useOverlayStore((state) => state.openPopover);
  const closePopover = useOverlayStore((state) => state.closePopover);
  const togglePopover = useOverlayStore((state) => state.togglePopover);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        closePopover(popoverId);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopover(popoverId);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, popoverId, closePopover]);

  return {
    containerRef,
    isOpen,
    open: () => openPopover(popoverId),
    close: () => closePopover(popoverId),
    toggle: () => togglePopover(popoverId),
  };
}
