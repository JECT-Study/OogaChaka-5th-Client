'use client';

import { Capacitor } from '@capacitor/core';
import { useRef, type ChangeEvent } from 'react';
import { snackbar } from '@/components';
import { CHILD_VERIFY_MESSAGES } from '@/constants/childMission';
import { captureWithNativeCamera } from '@/lib/nativeCamera';
import { openAppSettings } from '@/lib/openAppSettings';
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

// 사진 촬영: 첫 사용 안내 → 카메라 순서로 연다. 앱은 네이티브 카메라, 웹은 파일 입력을 쓴다.
export function useCameraCapture(onCapture: (file: File) => void) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { openOverlay } = useOverlayStore();
  const { cameraGuide, cameraDenied, captureFailed } = CHILD_VERIFY_MESSAGES;

  async function openNativeCamera() {
    try {
      const result = await captureWithNativeCamera();
      if (result.status === 'captured') onCapture(result.file);
      if (result.status === 'denied') {
        openOverlay({
          type: 'confirm-dialog',
          title: cameraDenied.title,
          description: cameraDenied.description,
          secondaryLabel: cameraDenied.cancel,
          primaryLabel: cameraDenied.confirm,
          primaryAppearance: 'secondary',
          onPrimary: () => {
            openAppSettings();
          },
        });
      }
    } catch (error) {
      console.error('[camera]', error);
      snackbar(captureFailed, { message: false, position: 'bottom-center' });
    }
  }

  function openCamera() {
    if (Capacitor.isNativePlatform()) {
      void openNativeCamera();
      return;
    }
    // 파일 입력은 클릭으로 인정받아야 열리므로 앞에 비동기 작업을 두지 않는다.
    inputRef.current?.click();
  }

  function requestCapture() {
    if (readGuideSeen()) {
      openCamera();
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
        openCamera();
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
