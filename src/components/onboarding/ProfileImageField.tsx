'use client';

import Thumbnail from '@/components/common/Thumnail';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';
import { useImagePicker } from '@/hook/useImagePicker';

type ProfileImageFieldProps = {
  onChange: (file: File) => void;
  disabled?: boolean;
};

export default function ProfileImageField({ onChange, disabled }: ProfileImageFieldProps) {
  const { previewUrl, open, inputProps } = useImagePicker(onChange);
  const { account } = ONBOARDING_MESSAGES;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-headline-1-normal text-label-normal tracking-[-0.0072px]">
        {account.photoLabel}
      </h2>
      <button
        type="button"
        aria-label={account.photoAriaLabel}
        disabled={disabled}
        onClick={open}
        className="w-fit rounded-md transition-opacity active:opacity-80 disabled:cursor-not-allowed"
      >
        <Thumbnail src={previewUrl} alt="" width={162} height={162} />
      </button>
      <input {...inputProps} />
    </section>
  );
}
