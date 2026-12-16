'use client';

import { useState } from 'react';
import Avatar from '@/components/common/avatar/Avatar';
import Button from '@/components/common/button/Button';
import Input from '@/components/common/text/Input';
import CheckCircle from '@/components/Icon/input/Check';
import { PARENT_SETTINGS_MESSAGES } from '@/constants/settings';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import { SETTINGS_ASSISTIVE_BUTTON_STYLE } from './buttonStyles';
import ProfileImageSheet from './ProfileImageSheet';
import SettingsHeader from './SettingsHeader';
import SettingsInfoCard from './SettingsInfoCard';

interface IProfileEditScreenProps {
  initialNickname: string;
  initialAvatarUrl: string | null;
  accountTypeBody: string;
  defaultImageSheetOpen?: boolean;
  /** Promise를 돌려주면 성공한 뒤에만 저장 완료로 표시하고, 실패(reject)하면 편집 상태를 유지한다. */
  onSave: (next: {
    nickname: string;
    avatarUrl: string | null;
    imageFile: File | null;
  }) => void | Promise<void>;
  onConfirmComplete: () => void;
}

export default function ProfileEditScreen({
  initialNickname,
  initialAvatarUrl,
  accountTypeBody,
  defaultImageSheetOpen = false,
  onSave,
  onConfirmComplete,
}: IProfileEditScreenProps) {
  const copy = PARENT_SETTINGS_MESSAGES.profile;
  const [nickname, setNickname] = useState(initialNickname);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(initialAvatarUrl);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const avatarSrc = useProtectedImageUrl(avatarUrl);
  const [imageSheetOpen, setImageSheetOpen] = useState(defaultImageSheetOpen);
  const [isSaved, setIsSaved] = useState(false);

  const trimmedNickname = nickname.trim();
  const isEmpty = trimmedNickname.length === 0;
  const hasChanges = trimmedNickname !== initialNickname.trim() || avatarUrl !== initialAvatarUrl;
  const canSave = !isEmpty && hasChanges && !saving;

  function handleNicknameChange(nextValue: string) {
    setNickname(nextValue);
    if (isSaved) {
      setIsSaved(false);
    }
  }

  function handleSelectImage(nextUrl: string, file: File) {
    setAvatarUrl(nextUrl);
    setImageFile(file);
    if (isSaved) {
      setIsSaved(false);
    }
  }

  function handleResetImage() {
    setAvatarUrl(null);
    setImageFile(null);
    if (isSaved) {
      setIsSaved(false);
    }
  }

  async function handleSubmit() {
    if (isSaved) {
      onConfirmComplete();
      return;
    }

    if (!canSave) return;

    setSaving(true);
    try {
      await onSave({ nickname: trimmedNickname, avatarUrl, imageFile });
      setIsSaved(true);
    } catch {
      // 실패 안내는 onSave 쪽에서 한다.
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.editTitle} />

      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-6 pb-6">
        <div className="flex flex-col items-center gap-3">
          <Avatar
            width={76}
            height={76}
            src={avatarSrc ?? undefined}
            alt={`${trimmedNickname || initialNickname} 프로필 이미지`}
          />
          <Button
            size="small"
            variant="neutral"
            appearance="filled"
            width={128}
            style={SETTINGS_ASSISTIVE_BUTTON_STYLE}
            onClick={() => setImageSheetOpen(true)}
          >
            {copy.changeImageLabel}
          </Button>
        </div>

        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="settings-profile-nickname"
            className="text-label-normal text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px]"
          >
            {copy.nicknameLabel}
          </label>
          <Input
            id="settings-profile-nickname"
            value={nickname}
            onChange={(event) => handleNicknameChange(event.target.value)}
            onClear={() => handleNicknameChange('')}
            status={isEmpty ? 'negative' : 'normal'}
            placeholder={copy.nicknamePlaceholder}
            helperText={copy.nicknameHelper}
            maxLength={20}
          />
        </div>

        <SettingsInfoCard
          title={copy.accountTypeTitle}
          body={accountTypeBody}
          variant="accountType"
        />
      </div>

      <div className="flex shrink-0 flex-col gap-3 pt-3 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        {isSaved && (
          <div
            role="status"
            aria-live="polite"
            className="bg-inverse-background/84 flex h-[52px] w-full items-center gap-2 rounded-md px-4"
          >
            <CheckCircle
              size={20}
              color="var(--color-status-foreground-positive)"
              aria-hidden="true"
            />
            <span className="text-static-white/88 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-bold tracking-[0.028px]">
              {copy.savedToast}
            </span>
          </div>
        )}

        <Button
          size="medium"
          variant="primary"
          appearance="filled"
          width="100%"
          height={48}
          disabled={!isSaved && !canSave}
          onClick={() => void handleSubmit()}
        >
          {isSaved ? copy.editConfirmLabel : copy.editSaveLabel}
        </Button>
      </div>

      <ProfileImageSheet
        open={imageSheetOpen}
        onClose={() => setImageSheetOpen(false)}
        onSelectImage={handleSelectImage}
        onResetDefault={handleResetImage}
      />
    </div>
  );
}
