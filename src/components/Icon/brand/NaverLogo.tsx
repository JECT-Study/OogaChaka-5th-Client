import type { IconProps } from '@/types/icon';

export default function NaverLogo({ size = 16, color = '#03C75A', style, ...props }: IconProps) {
  return (
    <svg
      width={(size * 16) / 16}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ color, ...style }}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="네이버"
      {...props}
    >
      <path d="M10.8491 8.56267L4.91687 0H0V16H5.15088V7.436L11.0831 16H16V0H10.8491V8.56267Z" />
    </svg>
  );
}
