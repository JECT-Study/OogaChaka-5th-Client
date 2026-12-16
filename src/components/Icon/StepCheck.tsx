import { DEFAULT_ICON_COLOR, type IconProps } from '@/types/icon';

export default function StepCheck({
  size = 12,
  color = DEFAULT_ICON_COLOR,
  style,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color, ...style }}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="완료"
      {...props}
    >
      <path d="M2.5 6.25 5 8.5l4.5-5" />
    </svg>
  );
}
