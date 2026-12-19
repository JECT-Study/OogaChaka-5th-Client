import { Capacitor } from '@capacitor/core';

/** 기기 설정의 우리 앱 화면을 연다. 바로 열 수 없는 환경(Android·웹)이면 false를 돌려준다. */
export function openAppSettings() {
  if (Capacitor.getPlatform() !== 'ios') return false;
  window.location.href = 'app-settings:';
  return true;
}
