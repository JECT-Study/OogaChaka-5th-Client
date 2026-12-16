'use client';

import { useEffect, useMemo } from 'react';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import { CHILD_VERIFY_MESSAGES as M } from '@/constants/childMission';
import { useCameraCapture } from '@/hook/useCameraCapture';

type MissionPhotoFieldProps = {
  file: File | null;
  fallbackUrl?: string | null;
  disabled?: boolean;
  onChange: (file: File) => void;
};

export default function MissionPhotoField({
  file,
  fallbackUrl,
  disabled,
  onChange,
}: MissionPhotoFieldProps) {
  const { requestCapture, inputProps } = useCameraCapture(onChange);
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const src = previewUrl ?? fallbackUrl ?? null;

  return (
    <>
      <button
        type="button"
        aria-label={M.photoAriaLabel}
        disabled={disabled}
        onClick={requestCapture}
        className="relative aspect-[335/315] w-full overflow-hidden rounded-[16px] bg-neutral-60 disabled:opacity-60"
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <ThumbnailDefault className="absolute inset-0 m-auto size-16 opacity-40" aria-hidden />
        )}
        <span className="bg-common-100/40 text-headline-1-normal text-static-white absolute inset-0 flex items-center justify-center">
          {M.editPhoto}
        </span>
      </button>
      <input {...inputProps} />
    </>
  );
}
