import dayjs from 'dayjs';

export function dDayLabel(dueDate: string) {
  const diff = dayjs(dueDate).startOf('day').diff(dayjs().startOf('day'), 'day');
  if (diff === 0) return 'D-DAY';
  return diff > 0 ? `D-${diff}` : `D+${Math.abs(diff)}`;
}
