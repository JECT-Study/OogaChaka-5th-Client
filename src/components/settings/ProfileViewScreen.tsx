'use client';

import Avatar from '@/components/common/avatar/Avatar';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import Button from '@/components/common/button/Button';
import MarketKebabMenu from '@/components/market/MarketKebabMenu';
import { PARENT_SETTINGS_MESSAGES } from '@/constants/settings';
import { SETTINGS_ASSISTIVE_BUTTON_STYLE } from './buttonStyles';
import SettingsHeader from './SettingsHeader';
import SettingsInfoCard from './SettingsInfoCard';

interface IProfileViewScreenProps {
  title: string;
  nickname: string;
  avatarUrl: string | null;
  accountTypeBody: string;
  onEdit: () => void;
  onDelete: () => void;
  onChangeImageClick: () => void;
}

export default function ProfileViewScreen({
  title,
  nickname,
  avatarUrl,
  accountTypeBody,
  onEdit,
  onDelete,
  onChangeImageClick,
}: IProfileViewScreenProps) {
  const copy = PARENT_SETTINGS_MESSAGES.profile;
  // 프로필 이미지(/api/v1/images/**)는 Bearer 토큰이 있어야 내려온다.
  const avatarSrc = useProtectedImageUrl(avatarUrl);

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader
        title={title}
        trailing={
          <MarketKebabMenu
            label={`${title} 메뉴`}
            items={[
              {
                id: 'delete',
                label: copy.menuDelete,
                onSelect: onDelete,
              },
              {
                id: 'edit',
                label: copy.menuEdit,
                onSelect: onEdit,
              },
            ]}
          />
        }
      />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-6 pb-6">
        <div className="flex flex-col items-center gap-3">
          <Avatar
            width={76}
            height={76}
            src={avatarSrc ?? undefined}
            alt={`${nickname} 프로필 이미지`}
          />
          <Button
            size="small"
            variant="neutral"
            appearance="filled"
            width={128}
            style={SETTINGS_ASSISTIVE_BUTTON_STYLE}
            onClick={onChangeImageClick}
          >
            {copy.changeImageLabel}
          </Button>
        </div>

        <div className="flex w-full flex-col gap-2">
          <p className="text-label-normal text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px]">
            {copy.nicknameLabel}
          </p>
          <div className="border-line-normal-neutral flex h-[50px] w-full items-center rounded-md border px-3 shadow-[0px_1px_2px_-1px_#1717171a]">
            <span className="text-label-normal truncate px-1 [font-feature-settings:'ss10'] text-[16px] leading-[1.5] font-normal tracking-[0.0144px]">
              {nickname}
            </span>
          </div>
        </div>

        <SettingsInfoCard
          title={copy.accountTypeTitle}
          body={accountTypeBody}
          variant="accountType"
        />
      </div>

      <div className="shrink-0 pt-3 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="medium"
          variant="primary"
          appearance="filled"
          width="100%"
          height={48}
          disabled
        >
          {copy.viewSaveLabel}
        </Button>
      </div>
    </div>
  );
}
