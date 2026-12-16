'use client';

import { useState } from 'react';
import { snackbar } from '@/components';
import Thumbnail from '@/components/common/Thumnail';
import { DEFAULT_PROFILE_IMAGES, ONBOARDING_MESSAGES } from '@/constants/onboarding';
import OnboardingSheet from './OnboardingSheet';

type DefaultProfileSheetProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (file: File) => void;
};

const { defaultProfile } = ONBOARDING_MESSAGES;

async function toFile(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const blob = await response.blob();
  const name = path.split('/').pop() ?? 'default-profile.png';
  return new File([blob], name, { type: blob.type || 'image/png' });
}

export default function DefaultProfileSheet({ open, onClose, onSelect }: DefaultProfileSheetProps) {
  const [loading, setLoading] = useState(false);

  async function handleSelect(path: string) {
    if (loading) return;
    setLoading(true);
    try {
      onSelect(await toFile(path));
      onClose();
    } catch {
      snackbar(defaultProfile.loadFailed, { message: false, position: 'bottom-center' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <OnboardingSheet open={open} title={defaultProfile.title} onClose={onClose}>
      <div className="grid grid-cols-2 gap-3 pb-6">
        {DEFAULT_PROFILE_IMAGES.map((path, index) => (
          <button
            key={path}
            type="button"
            aria-label={defaultProfile.optionAriaLabel(index)}
            disabled={loading}
            onClick={() => void handleSelect(path)}
            className="rounded-md transition-opacity active:opacity-80 disabled:opacity-60"
          >
            <Thumbnail src={path} alt="" width="100%" />
          </button>
        ))}
      </div>
    </OnboardingSheet>
  );
}
