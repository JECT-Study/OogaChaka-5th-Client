'use client';

import { useEffect, useState } from 'react';
import { api } from '@/service/api';

function isProtectedImagePath(url: string): boolean {
  return url.startsWith('/api/v1/images/') && !url.startsWith('/api/v1/images/market-');
}

export function useProtectedImageUrl(imageUrl: string | null | undefined): string | null {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  const isProtected = Boolean(imageUrl && isProtectedImagePath(imageUrl));

  useEffect(() => {
    if (!imageUrl || !isProtected) {
      return;
    }

    let revoked = false;
    let createdUrl: string | null = null;

    api
      .get<Blob>(imageUrl, { responseType: 'blob' })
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
  }, [imageUrl, isProtected]);

  if (!imageUrl) return null;
  return isProtected ? objectUrl : imageUrl;
}
