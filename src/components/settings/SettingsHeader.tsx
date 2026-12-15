'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { ChevronLeft, IconButton } from '@/components';

interface ISettingsHeaderProps {
  title: string;
  onBack?: () => void;
  trailing?: ReactNode;
}

export default function SettingsHeader({ title, onBack, trailing }: ISettingsHeaderProps) {
  const router = useRouter();

  return (
    <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center justify-between px-5">
      <div className="flex min-w-0 items-center">
        <IconButton
          icon={ChevronLeft}
          label="뒤로가기"
          iconSize={16}
          className="-ml-3"
          onClick={onBack ?? (() => router.back())}
        />
        <h1 className="text-heading-1 text-label-normal truncate px-2 py-2 [font-feature-settings:'ss10']">
          {title}
        </h1>
      </div>

      {trailing && <div className="flex shrink-0 items-center">{trailing}</div>}
    </header>
  );
}
