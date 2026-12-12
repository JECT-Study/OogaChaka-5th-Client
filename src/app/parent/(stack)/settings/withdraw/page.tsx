'use client';

import { useRouter } from 'next/navigation';
import { useState, type CSSProperties } from 'react';
import { Button, snackbar } from '@/components';
import {
  SETTINGS_ASSISTIVE_ACTIVE_STYLE,
  SETTINGS_ASSISTIVE_BUTTON_STYLE,
} from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { useOverlayStore } from '@/store/useOverlayStore';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

const ACKNOWLEDGE_REST_STYLE = {
  ...SETTINGS_ASSISTIVE_BUTTON_STYLE,
  '--button-border': 'transparent',
  '--button-pressed-border': 'transparent',
  '--button-focused-border': 'var(--color-line-solid-neutral)',
  borderWidth: '1.5px',
} as CSSProperties;

const CONTINUE_BUTTON_STYLE = {
  '--button-bg': 'var(--color-primary-normal)',
  '--button-text': 'var(--color-static-white)',
  '--button-border': 'var(--color-line-solid-primary)',
  '--button-pressed-bg': 'var(--color-primary-heavy)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-pressed-border': 'var(--color-line-solid-primary)',
  '--button-focused-bg': 'var(--color-primary-normal)',
  '--button-focused-text': 'var(--color-static-white)',
  '--button-focused-border': 'var(--color-line-solid-primary)',
  '--button-disabled-bg': 'var(--color-interaction-disabled)',
  '--button-disabled-text': 'var(--color-label-disabled)',
  '--button-disabled-border': 'transparent',
  borderWidth: '1.3px',
} as CSSProperties;

export default function ParentWithdrawPage() {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const isFamilyConnected = useParentSettingsStore((state) => state.isFamilyConnected);
  const childProfile = useParentSettingsStore((state) => state.childProfile);
  const resetAll = useParentSettingsStore((state) => state.resetAll);

  const [acknowledged, setAcknowledged] = useState(false);
  const copy = PARENT_SETTINGS_MESSAGES.withdraw;
  const hasConnectedChild = isFamilyConnected && childProfile !== null;

  function handleContinueClick() {
    if (!acknowledged) return;

    const modalCopy = hasConnectedChild ? copy.confirmWithChildModal : copy.confirmModal;

    openOverlay({
      type: 'confirm-dialog',
      title: modalCopy.title,
      description: modalCopy.description,
      secondaryLabel: modalCopy.cancelLabel,
      primaryLabel: modalCopy.confirmLabel,
      primaryAppearance: hasConnectedChild ? 'secondary' : 'outlined',
      onPrimary: () => {
        resetAll();
        snackbar(copy.successToast, {
          message: true,
          position: 'bottom-center',
        });
        router.replace('/');
      },
    });
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-6 overflow-y-auto pt-6 pb-4">
        <div className="flex flex-col gap-6">
          {copy.cards.map((card) => (
            <SettingsInfoCard
              key={card.id}
              title={card.title}
              body={card.body}
              onClick={
                card.id === 'reset'
                  ? () => router.push(ROUTES.parent.settingsAccountReset())
                  : undefined
              }
            />
          ))}

          <SettingsMenuItem
            label={copy.privacyGuideLabel}
            onClick={() => router.push(ROUTES.parent.settingsServicePrivacy)}
          />
        </div>

        <Button
          size="medium"
          variant="neutral"
          appearance="outlined"
          width="100%"
          height={48}
          aria-pressed={acknowledged}
          style={acknowledged ? SETTINGS_ASSISTIVE_ACTIVE_STYLE : ACKNOWLEDGE_REST_STYLE}
          onClick={() => setAcknowledged((prev) => !prev)}
        >
          {copy.acknowledgeLabel}
        </Button>
      </div>

      <div className="shrink-0 pt-3 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="medium"
          variant="primary"
          appearance="outlined"
          width="100%"
          height={48}
          disabled={!acknowledged}
          style={CONTINUE_BUTTON_STYLE}
          onClick={handleContinueClick}
        >
          {copy.continueLabel}
        </Button>
      </div>
    </div>
  );
}
