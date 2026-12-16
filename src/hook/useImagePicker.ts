'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { snackbar } from '@/components';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import { PROFILE_IMAGE_CONSTRAINTS } from '@/types/user/types';

const ACCEPTED: readonly string[] = PROFILE_IMAGE_CONSTRAINTS.ACCEPTED_MIME_TYPES;

// 프로필 사진 선택: 형식·용량을 검사하고 미리보기 URL을 만든다.
export function useImagePicker(onPick?: (file: File) => void) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function open() {
    inputRef.current?.click();
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = '';
    if (!picked) return;

    if (!ACCEPTED.includes(picked.type)) {
      snackbar(ONBOARDING_MESSAGES.profileImage.unsupported, {
        message: false,
        position: 'bottom-center',
      });
      return;
    }
    if (picked.size > PROFILE_IMAGE_CONSTRAINTS.MAX_BYTES) {
      snackbar(ONBOARDING_MESSAGES.profileImage.tooLarge, {
        message: false,
        position: 'bottom-center',
      });
      return;
    }
    setFile(picked);
    onPick?.(picked);
  }

  const inputProps = {
    ref: inputRef,
    type: 'file' as const,
    accept: ACCEPTED.join(','),
    hidden: true,
    onChange: handleChange,
  };

  return { file, previewUrl, open, inputProps };
}
