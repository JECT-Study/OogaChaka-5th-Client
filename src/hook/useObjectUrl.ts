'use client';

import { useEffect, useMemo } from 'react';

/** 파일 미리보기용 object URL을 만들고, 파일이 바뀌거나 화면을 떠날 때 해제한다. */
export function useObjectUrl(file: File | null): string | null {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  return url;
}
