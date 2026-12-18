'use client';

import { useEffect, useRef, type ChangeEvent, type MouseEvent } from 'react';
import Button from '@/components/common/button/Button';
import { PARENT_SETTINGS_MESSAGES } from '@/constants/settings';
import { SETTINGS_OUTLINED_PRIMARY_STYLE, SETTINGS_SECONDARY_BUTTON_STYLE } from './buttonStyles';

interface IProfileImageSheetProps {
  open: boolean;
  onClose: () => void;
  /** 미리보기용 data URL과 업로드용 원본 파일 */
  onSelectImage: (dataUrl: string, file: File) => void;
  onResetDefault: () => void;
}

export default function ProfileImageSheet({
  open,
  onClose,
  onSelectImage,
  onResetDefault,
}: IProfileImageSheetProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const copy = PARENT_SETTINGS_MESSAGES.profile.imageSheet;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelectImage(reader.result, file);
        onClose();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="presentation"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0f0f0fa3]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-image-sheet-title"
        aria-describedby="profile-image-sheet-desc"
        className="font-pretendard bg-static-white flex w-full max-w-[375px] flex-col rounded-t-[20px] [font-feature-settings:'ss10'] shadow-[0_-8px_10px_-4px_rgba(143,143,143,0.08),0_-12px_24px_-6px_rgba(143,143,143,0.04)]"
      >
        <div className="flex flex-col items-center gap-6 py-3">
          <span aria-hidden="true" className="bg-line-solid-normal h-1 w-[74px] rounded-[4px]" />
          <h2
            id="profile-image-sheet-title"
            className="text-label-normal text-center text-[24px] leading-[1.25] font-bold tracking-[-0.1944px]"
          >
            {copy.title}
          </h2>
        </div>

        <p
          id="profile-image-sheet-desc"
          className="text-label-alternative px-11 pt-2 text-center text-[18px] leading-[1.445] font-normal tracking-[-0.0072px] break-keep"
        >
          {copy.description}
        </p>

        <div className="to-static-white flex flex-col gap-5 bg-gradient-to-b from-transparent to-20% px-5 pt-5 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <Button
            size="large"
            variant="primary"
            appearance="outlined"
            width="100%"
            style={SETTINGS_OUTLINED_PRIMARY_STYLE}
            onClick={() => fileInputRef.current?.click()}
          >
            {copy.pickFromLibrary}
          </Button>

          <Button
            size="large"
            variant="neutral"
            appearance="filled"
            width="100%"
            style={SETTINGS_SECONDARY_BUTTON_STYLE}
            onClick={() => {
              onResetDefault();
              onClose();
            }}
          >
            {copy.resetToDefault}
          </Button>
        </div>
      </div>
    </div>
  );
}
