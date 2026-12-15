'use client';
import { ChevronLeft, ChevronRight, IconButton } from '@/components';
import type { IDatePickerHeaderProps } from '@/types/date-picker';

export default function DatePickerHeader({
  type,
  month,
  year,
  next,
  prev,
  onTitleClick,
  className = '',
}: IDatePickerHeaderProps) {
  const titleText = `${type === 'month' && year ? `${year}년 ` : ''}${month}월`;

  return (
    <div className={`flex h-[30px] w-[258px] items-center justify-between ${className}`}>
      <IconButton icon={ChevronLeft} label="이전" iconSize={14} onClick={prev} />
      {onTitleClick ? (
        <button
          type="button"
          onClick={onTitleClick}
          className="text-heading-1 text-label-normal hover:bg-neutral-5 active:bg-neutral-10 rounded-sm px-2 py-0.5 [font-feature-settings:'ss10'] transition-colors"
        >
          {titleText}
        </button>
      ) : (
        <div className="text-heading-1 text-label-normal [font-feature-settings:'ss10']">
          {titleText}
        </div>
      )}
      <IconButton icon={ChevronRight} label="다음" iconSize={14} onClick={next} />
    </div>
  );
}
