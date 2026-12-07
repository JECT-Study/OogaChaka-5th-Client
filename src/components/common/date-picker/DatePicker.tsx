'use client';

import dayjs, { type Dayjs } from 'dayjs';
import { useState } from 'react';
import { MonthSelector, WeekSelector } from '@/components';
import { useOverlayStore } from '@/store/useOverlayStore';
import type { IDatePickerProps } from '@/types/date-picker';

export default function DatePicker({ type = 'week', initialDate, onChangeDate }: IDatePickerProps) {
  const [currentDate, setCurrentDate] = useState<Dayjs>(() => initialDate ?? dayjs());
  const [weekSyncKey, setWeekSyncKey] = useState(0);
  const openOverlay = useOverlayStore((state) => state.openOverlay);

  const handleWeekChange = (date: Dayjs) => {
    setCurrentDate(date);
    onChangeDate?.(date);
  };

  const handleOpenMonthPicker = () => {
    openOverlay({
      type: 'date-picker',
      initialDate: currentDate,
      onSelectDay: (date) => {
        setCurrentDate(date);
        setWeekSyncKey((prev) => prev + 1);
        onChangeDate?.(date);
      },
    });
  };

  return (
    <div className="flex w-full flex-col items-center">
      {type === 'week' ? (
        <WeekSelector
          key={weekSyncKey}
          initialDate={currentDate}
          onChangeDate={handleWeekChange}
          onMonthClick={handleOpenMonthPicker}
        />
      ) : (
        <MonthSelector initialDate={initialDate} onChangeDate={onChangeDate} />
      )}
    </div>
  );
}
