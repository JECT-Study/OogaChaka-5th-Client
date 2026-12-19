import { Camera, CameraDirection, CameraResultType, CameraSource } from '@capacitor/camera';

const MAX_SIDE = 1920;
const QUALITY = 85;

export type NativeCaptureResult =
  { status: 'captured'; file: File } | { status: 'denied' } | { status: 'cancelled' };

/** 앱(iOS·Android)에서 권한을 요청한 뒤 기기 카메라로 사진을 찍는다. */
export async function captureWithNativeCamera(): Promise<NativeCaptureResult> {
  // 처음이면 시스템 권한 창이 뜨고, 이미 정해졌으면 저장된 상태가 바로 돌아온다.
  const { camera } = await Camera.requestPermissions({ permissions: ['camera'] });
  if (camera === 'denied') return { status: 'denied' };

  try {
    const photo = await Camera.getPhoto({
      source: CameraSource.Camera,
      direction: CameraDirection.Rear,
      resultType: CameraResultType.Base64,
      quality: QUALITY,
      width: MAX_SIDE,
      height: MAX_SIDE,
    });
    const type = `image/${photo.format === 'jpg' ? 'jpeg' : photo.format}`;
    const blob = await (await fetch(`data:${type};base64,${photo.base64String}`)).blob();
    return {
      status: 'captured',
      file: new File([blob], `photo-${Date.now()}.${photo.format}`, { type }),
    };
  } catch (error) {
    // 플러그인은 취소를 별도 코드 없이 메시지로만 알려준다.
    if (error instanceof Error && /cancelled/i.test(error.message)) return { status: 'cancelled' };
    throw error;
  }
}
