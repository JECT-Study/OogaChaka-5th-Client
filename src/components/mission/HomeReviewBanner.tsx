import Link from 'next/link';
import { PARENT_HOME_MESSAGES, ROUTES } from '@/constants';

interface IHomeReviewBannerProps {
  reviewCount: number;
}

export default function HomeReviewBanner({ reviewCount }: IHomeReviewBannerProps) {
  if (reviewCount <= 0) {
    return null;
  }

  return (
    <div className="bg-space-indigo-600 -mx-5 flex items-center justify-between px-5 py-4">
      <span className="text-body-1-normal text-static-white [font-feature-settings:'ss10'] tracking-[-0.352px]">
        {PARENT_HOME_MESSAGES.reviewBannerTitle}
      </span>

      <Link
        href={ROUTES.parent.verify}
        className="bg-static-white border-cool-neutral-10 text-lavender-grey-700 shadow-ds-micro inline-flex items-center justify-center rounded-md border-[1.5px] px-3 py-2 text-[12px] leading-none font-semibold whitespace-nowrap transition-opacity active:opacity-80"
      >
        {PARENT_HOME_MESSAGES.reviewBannerBadge(reviewCount)}
      </Link>
    </div>
  );
}
