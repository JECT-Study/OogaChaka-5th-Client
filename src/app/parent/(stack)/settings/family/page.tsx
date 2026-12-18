'use client';

import { useRouter } from 'next/navigation';
import { Button, Empty, snackbar } from '@/components';
import { SETTINGS_SECONDARY_BUTTON_STYLE } from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SettingsProfileCard from '@/components/settings/SettingsProfileCard';
import { PARENT_SETTINGS_MESSAGES, ROUTES } from '@/constants';
import { isFamilyNotFound, useGetMyFamily } from '@/service/family';
import { useOverlayStore } from '@/store/useOverlayStore';

export default function ParentFamilySettingsPage() {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const { data: family, isPending, isError, error, refetch } = useGetMyFamily();
  const connectedChild = family?.members.find(
    (member) => member.familyRole === 'CHILD' && member.connected,
  );

  const copy = PARENT_SETTINGS_MESSAGES.family;

  function handleDisconnectClick() {
    openOverlay({
      type: 'confirm-dialog',
      title: copy.disconnectModal.title,
      description: copy.disconnectModal.description,
      secondaryLabel: copy.disconnectModal.cancelLabel,
      primaryLabel: copy.disconnectModal.confirmLabel,
      primaryAppearance: 'outlined',
      // 가족 연결 해제 API가 아직 없다.
      onPrimary: () => {
        snackbar(copy.disconnectUnsupported, { message: false, position: 'bottom-center' });
      },
    });
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      {isPending ? null : isError && !isFamilyNotFound(error) ? (
        <div className="flex min-h-0 flex-1 items-center">
          <Empty title={copy.loadFailed} actionLabel={copy.retry} onAction={() => void refetch()} />
        </div>
      ) : connectedChild ? (
        <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-6 pb-8">
          <SettingsProfileCard
            name={copy.childCardName(connectedChild.nickname)}
            subtitle={copy.childCardSubtitle}
            avatarUrl={connectedChild.profileImageUrl}
            onClick={() => router.push(ROUTES.parent.settingsChildProfile)}
          />

          <SettingsInfoCard
            title={copy.connectionTitle}
            body={copy.connectionBody}
            onClick={() => router.push(ROUTES.parent.settingsFamilyInvite)}
          />

          <nav aria-label="가족 연결 메뉴" className="flex flex-col gap-4">
            <SettingsMenuItem
              label={copy.menuConsent}
              onClick={() => router.push(ROUTES.parent.settingsFamilyConsent)}
            />
            <SettingsMenuItem
              label={copy.menuInvite}
              onClick={() => router.push(ROUTES.parent.settingsFamilyInvite)}
            />
            <SettingsMenuItem label={copy.menuDisconnect} onClick={handleDisconnectClick} />
          </nav>
        </div>
      ) : (
        <>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-6 pb-6">
            <SettingsInfoCard title={copy.emptyTitle} body={copy.emptyBody} />
          </div>

          <div className="to-static-white -mx-5 shrink-0 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
            <Button
              size="large"
              variant="neutral"
              appearance="filled"
              width="100%"
              style={SETTINGS_SECONDARY_BUTTON_STYLE}
              onClick={() => router.push(ROUTES.parent.settingsFamilyInvite)}
            >
              {copy.shareInviteCodeLabel}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
