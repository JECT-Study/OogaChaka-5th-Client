'use client';

import { useEffect, useState } from 'react';
import { API_BASE_URL, api } from '@/service/api';

const PROTECTED_IMAGE_PREFIX = '/api/v1/images/';

/** 인증이 필요한 이미지면 API 경로를, 아니면 null을 돌려준다. 절대 URL(API_BASE_URL 포함)도 처리한다. */
function toProtectedImagePath(url: string): string | null {
  const path = API_BASE_URL && url.startsWith(API_BASE_URL) ? url.slice(API_BASE_URL.length) : url;
  return path.startsWith(PROTECTED_IMAGE_PREFIX) ? path : null;
}

/**
 * `/api/v1/images/**` 이미지는 Bearer 토큰이 있어야 내려와서 `<img src>`로 바로 쓸 수 없다.
 * 토큰을 붙여 blob으로 받아 object URL을 돌려주고, 그 밖의 URL(blob:, 정적 파일 등)은 그대로 돌려준다.
 */
export function useProtectedImageUrl(imageUrl: string | null | undefined): string | null {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  const protectedPath = imageUrl ? toProtectedImagePath(imageUrl) : null;

  useEffect(() => {
    if (!protectedPath) {
      return;
    }

    let revoked = false;
    let createdUrl: string | null = null;

    api
      .get<Blob>(protectedPath, { responseType: 'blob' })
      .then((response) => {
        if (revoked) return;
        createdUrl = URL.createObjectURL(response.data);
        setObjectUrl(createdUrl);
      })
      .catch(() => {
        if (!revoked) setObjectUrl(null);
      });

    return () => {
      revoked = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
      setObjectUrl(null);
    };
  }, [protectedPath]);

  if (!imageUrl) return null;
  return protectedPath ? objectUrl : imageUrl;
}
