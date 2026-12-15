'use client';

import { useRef, type ChangeEvent } from 'react';
import { snackbar } from '@/components';
import { CHILD_VERIFY_MESSAGES } from '@/constants/childMission';
import { useOverlayStore } from '@/store/useOverlayStore';

const GUIDE_SEEN_KEY = 'oogachaka:camera-guide-seen';
const ACCEPTED = /^image\//;

function readGuideSeen() {
  try {
    return localStorage.getItem(GUIDE_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markGuideSeen() {
  try {
    localStorage.setItem(GUIDE_SEEN_KEY, '1');
  } catch {
    return;
  }
}

async function isCameraDenied() {
  try {
    const status = await navigator.permissions?.query({ name: 'camera' as PermissionName });
    return status?.state === 'denied';
  } catch {
    return false;
  }
}

// 사진 촬영: 첫 사용 안내 → 권한 확인 → 카메라(파일 입력) 순서로 연다.
export function useCameraCapture(onCapture: (file: File) => void) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { openOverlay } = useOverlayStore();
  const { cameraGuide, cameraDenied, captureFailed } = CHILD_VERIFY_MESSAGES;

  async function openCamera() {
    if (await isCameraDenied()) {
      openOverlay({
        type: 'confirm-dialog',
        title: cameraDenied.title,
        description: cameraDenied.description,
        secondaryLabel: cameraDenied.cancel,
        primaryLabel: cameraDenied.confirm,
        primaryAppearance: 'secondary',
        onPrimary: () =>
          snackbar(cameraDenied.howTo, { message: false, position: 'bottom-center' }),
      });
      return;
    }
    inputRef.current?.click();
  }

  function requestCapture() {
    if (readGuideSeen()) {
      void openCamera();
      return;
    }
    openOverlay({
      type: 'confirm-dialog',
      title: cameraGuide.title,
      description: cameraGuide.description,
      secondaryLabel: cameraGuide.later,
      primaryLabel: cameraGuide.confirm,
      primaryAppearance: 'secondary',
      onPrimary: () => {
        markGuideSeen();
        void openCamera();
      },
    });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !ACCEPTED.test(file.type) || file.size === 0) {
      if (file) snackbar(captureFailed, { message: false, position: 'bottom-center' });
      return;
    }
    onCapture(file);
  }

  const inputProps = {
    ref: inputRef,
    type: 'file' as const,
    accept: 'image/*',
    capture: 'environment' as const,
    hidden: true,
    onChange: handleChange,
  };

  return { requestCapture, inputProps };
}
