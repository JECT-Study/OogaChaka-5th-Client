'use client';

import { useMemo, useState } from 'react';
import { Button, snackbar } from '@/components';
import { SETTINGS_SECONDARY_BUTTON_STYLE } from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import {
  COMMON_SETTINGS_MESSAGES,
  INQUIRY_FAQS,
  INQUIRY_TABS,
  SUPPORT_EMAIL,
  type InquiryCategory,
} from '@/constants';

export default function InquiryScreen() {
  const [activeCategory, setActiveCategory] = useState<InquiryCategory>('ALL');
  const copy = COMMON_SETTINGS_MESSAGES.inquiry;

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'ALL') {
      return INQUIRY_FAQS;
    }
    return INQUIRY_FAQS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  function copySupportEmail(message: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(SUPPORT_EMAIL).catch(() => {});
    }
    snackbar(message, {
      message: true,
      position: 'bottom-center',
    });
  }

  function handleEmailInquiry() {
    copySupportEmail(copy.mailFallbackToast);
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${SUPPORT_EMAIL}`;
    }
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-5 pb-6">
        <section aria-label="문의 안내" className="flex flex-col gap-4">
          <SettingsInfoCard title={copy.helpTitle} body={copy.helpBody} />
          <SettingsInfoCard title={copy.guideTitle} body={copy.guideBody} />
          <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
            {copy.replyCaption}
          </p>
        </section>

        <section aria-label="자주 묻는 질문" className="flex flex-col gap-4">
          <div className="flex w-full flex-col">
            <div
              role="tablist"
              aria-label="문의 카테고리"
              className="flex h-[44px] w-full items-center gap-2 overflow-x-auto"
            >
              {INQUIRY_TABS.map((tab) => {
                const isActive = tab.id === activeCategory;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative flex h-full min-w-[56px] shrink-0 cursor-pointer items-center justify-center px-2 [font-feature-settings:'ss10'] text-[16px] leading-[1.5] whitespace-nowrap transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none ${
                      isActive
                        ? 'text-label-strong font-semibold tracking-[-0.352px]'
                        : 'text-label-assistive font-normal tracking-[0.0144px]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="bg-label-strong absolute right-0 bottom-0 left-0 h-[2px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div aria-hidden="true" className="bg-line-normal-alternative h-px w-full" />
          </div>

          <button
            type="button"
            onClick={() => copySupportEmail(copy.copiedToast)}
            className="text-label-alternative active:text-label-normal w-full cursor-pointer text-left [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px] transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none"
          >
            {copy.copyHint}
          </button>

          <div className="flex flex-col gap-4">
            {filteredFaqs.map((faq) => (
              <SettingsInfoCard key={faq.id} title={faq.title} body={faq.body} />
            ))}
          </div>
        </section>
      </div>

      <div className="to-static-white -mx-5 shrink-0 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={SETTINGS_SECONDARY_BUTTON_STYLE}
          onClick={handleEmailInquiry}
        >
          {copy.emailButtonLabel}
        </Button>
      </div>
    </div>
  );
}
