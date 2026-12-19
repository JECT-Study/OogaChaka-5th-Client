import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';

export type NotificationPermissionStatus = 'granted' | 'denied' | 'prompt' | 'unsupported';

function fromNative(state: string): NotificationPermissionStatus {
  return state === 'granted' || state === 'denied' ? state : 'prompt';
}

function fromWeb(state: NotificationPermission): NotificationPermissionStatus {
  return state === 'default' ? 'prompt' : state;
}

export async function getNotificationPermission(): Promise<NotificationPermissionStatus> {
  if (Capacitor.isNativePlatform()) {
    return fromNative((await PushNotifications.checkPermissions()).receive);
  }
  return 'Notification' in window ? fromWeb(Notification.permission) : 'unsupported';
}

/** 아직 정하지 않았으면 시스템 권한 창을 띄운다. 이미 정했으면 창 없이 현재 상태를 돌려준다. */
export async function requestNotificationPermission(): Promise<NotificationPermissionStatus> {
  if (Capacitor.isNativePlatform()) {
    return fromNative((await PushNotifications.requestPermissions()).receive);
  }
  return 'Notification' in window ? fromWeb(await Notification.requestPermission()) : 'unsupported';
}
