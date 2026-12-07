'use client';

import dayjs, { type Dayjs } from 'dayjs';
import { useEffect, useState } from 'react';
import { MonthSelector, Overlay, WeekSelector } from '@/components';
import type { IDatePickerProps } from '@/types/date-picker';

export default function DatePicker({ type = 'week', initialDate, onChangeDate }: IDatePickerProps) {
  const [currentDate, setCurrentDate] = useState<Dayjs>(() => initialDate ?? dayjs());
  const [monthOpen, setMonthOpen] = useState(false);
  const [weekSyncKey, setWeekSyncKey] = useState(0);

  useEffect(() => {
    if (!monthOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMonthOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [monthOpen]);

  const handleWeekChange = (date: Dayjs) => {
    setCurrentDate(date);
    onChangeDate?.(date);
  };

  const handleMonthSelect = (date: Dayjs) => {
    setCurrentDate(date);
    setWeekSyncKey((prev) => prev + 1);
    setMonthOpen(false);
    onChangeDate?.(date);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {type === 'week' ? (
        <>
          <WeekSelector
            key={weekSyncKey}
            initialDate={currentDate}
            onChangeDate={handleWeekChange}
            onMonthClick={() => setMonthOpen(true)}
          />
          <Overlay
            type="bright"
            isOpen={monthOpen}
            aria-hidden={undefined}
            className="px-content-safe"
            onClick={(event) => {
              if (event.target === event.currentTarget) setMonthOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="날짜 선택"
              className="bg-static-white shadow-ds-medium rounded-md"
            >
              <MonthSelector initialDate={currentDate} onSelectDay={handleMonthSelect} />
            </div>
          </Overlay>
        </>
      ) : (
        <MonthSelector initialDate={initialDate} onChangeDate={onChangeDate} />
      )}
    </div>
  );
}
