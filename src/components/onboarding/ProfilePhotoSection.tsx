'use client';

import { useEffect, useMemo } from 'react';
import Button from '@/components/common/button/Button';
import Thumbnail from '@/components/common/Thumnail';
import { useImagePicker } from '@/hook/useImagePicker';
import { ASSISTIVE_BUTTON_STYLE } from './buttonStyles';

type ProfilePhotoSectionProps = {
  file?: File;
  onFileChange: (file: File) => void;
  size: number;
  actionLabel: string;
  onAction?: () => void;
  editLabel?: string;
  photoAriaLabel: string;
  disabled?: boolean;
};

function useObjectUrl(file?: File) {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);
  return url;
}

export default function ProfilePhotoSection({
  file,
  onFileChange,
  size,
  actionLabel,
  onAction,
  editLabel,
  photoAriaLabel,
  disabled,
}: ProfilePhotoSectionProps) {
  const { open, inputProps } = useImagePicker(onFileChange);
  const previewUrl = useObjectUrl(file);

  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex justify-center">
        <button
          type="button"
          aria-label={photoAriaLabel}
          disabled={disabled}
          onClick={open}
          className="relative overflow-hidden rounded-md transition-opacity active:opacity-80 disabled:cursor-not-allowed"
        >
          <Thumbnail src={previewUrl} alt="" width={size} height={size} />
          {previewUrl && editLabel && (
            <span className="bg-common-100/64 text-label-1-normal text-static-white absolute inset-0 flex items-center justify-center font-bold tracking-[0.028px]">
              {editLabel}
            </span>
          )}
        </button>
        <input {...inputProps} />
      </div>

      <Button
        size="large"
        variant="neutral"
        width="100%"
        style={ASSISTIVE_BUTTON_STYLE}
        disabled={disabled}
        onClick={onAction ?? open}
      >
        {actionLabel}
      </Button>
    </section>
  );
}
