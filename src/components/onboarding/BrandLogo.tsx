import LogoMark from '@/components/Icon/brand/LogoMark';
import Wordmark from '@/components/Icon/brand/Wordmark';
import { ONBOARDING_MESSAGES } from '@/constants/onboarding';

export default function BrandLogo() {
  return (
    <div className="flex flex-col items-center">
      <LogoMark size={45} aria-hidden />
      <h1 className="mt-7 flex h-15 items-center">
        <Wordmark size={33} aria-label={ONBOARDING_MESSAGES.brand.name} />
      </h1>
      <p className="text-label-2 text-neutral-60 mt-0.5 text-center [font-feature-settings:'ss10'] tracking-[0.0325px] whitespace-pre-line">
        {ONBOARDING_MESSAGES.brand.slogan}
      </p>
    </div>
  );
}
