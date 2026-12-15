'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import MonthSelector from '@/components/common/date-picker/MonthSelector';
import Overlay from '@/components/common/feedback/Overlay';
import ConfirmDialog from '@/components/market/dialog/ConfirmDialog';
import LeaveConfirmDialog from '@/components/market/dialog/LeaveConfirmDialog';
import ConfirmSheet from '@/components/market/sheet/ConfirmSheet';
import { useOverlayStore } from '@/store/useOverlayStore';

export default function GlobalOverlayHost() {
  const pathname = usePathname();
  const { overlays, closeOverlay, closeAllOverlays } = useOverlayStore();

  useEffect(() => {
    closeAllOverlays();
  }, [pathname, closeAllOverlays]);

  useEffect(() => {
    if (overlays.length === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeOverlay();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [overlays.length, closeOverlay]);

  if (overlays.length === 0) {
    return null;
  }

  return (
    <>
      {overlays.map((entry) => {
        switch (entry.type) {
          case 'confirm-dialog':
            return (
              <ConfirmDialog
                key={entry.id}
                open
                title={entry.title}
                description={entry.description}
                secondaryLabel={entry.secondaryLabel}
                primaryLabel={entry.primaryLabel}
                primaryAppearance={entry.primaryAppearance}
                onBackdropClose={() => closeOverlay(entry.id)}
                onSecondary={() => {
                  closeOverlay(entry.id);
                  entry.onSecondary?.();
                }}
                onPrimary={() => {
                  closeOverlay(entry.id);
                  entry.onPrimary?.();
                }}
              />
            );

          case 'purchase-complete':
            return (
              <ConfirmDialog
                key={entry.id}
                type="complete"
                open
                thumbnailSrc={entry.thumbnailSrc}
                thumbnailAlt={entry.thumbnailAlt}
                title={entry.title}
                description={entry.description}
                actionLabel={entry.actionLabel}
                onAction={() => {
                  closeOverlay(entry.id);
                  entry.onAction();
                }}
              />
            );

          case 'leave-dialog':
            return (
              <LeaveConfirmDialog
                key={entry.id}
                open
                mode={entry.mode}
                onClose={() => closeOverlay(entry.id)}
                onLeave={() => {
                  closeOverlay(entry.id);
                  entry.onLeave();
                }}
              />
            );

          case 'delete-sheet':
            return (
              <ConfirmSheet
                key={entry.id}
                type="delete"
                open
                itemId={entry.itemId}
                onClose={() => closeOverlay(entry.id)}
                onSuccess={entry.onSuccess}
              />
            );

          case 'purchase-sheet':
            return (
              <ConfirmSheet
                key={entry.id}
                type="purchase"
                open
                itemId={entry.itemId}
                title={entry.title}
                points={entry.points}
                onClose={() => closeOverlay(entry.id)}
                onSuccess={entry.onSuccess}
              />
            );

          case 'date-picker':
            return (
              <Overlay
                key={entry.id}
                type="bright"
                isOpen
                aria-hidden={undefined}
                className="px-content-safe"
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    closeOverlay(entry.id);
                  }
                }}
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="날짜 선택"
                  className="bg-static-white shadow-ds-medium rounded-md"
                >
                  <MonthSelector
                    initialDate={entry.initialDate}
                    minDate={entry.minDate}
                    onSelectDay={(date) => {
                      entry.onSelectDay(date);
                      closeOverlay(entry.id);
                    }}
                  />
                </div>
              </Overlay>
            );
        }
      })}
    </>
  );
}
