'use client';

import { useRouter } from 'next/navigation';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import { COMMON_SETTINGS_MESSAGES } from '@/constants';

interface IServiceInfoScreenProps {
  routes: {
    about: string;
    terms: string;
    privacy: string;
    licenses: string;
  };
}

export default function ServiceInfoScreen({ routes }: IServiceInfoScreenProps) {
  const router = useRouter();
  const copy = COMMON_SETTINGS_MESSAGES.serviceInfo;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <nav aria-label={copy.title} className="flex flex-col gap-4 pt-5 pb-8">
        <SettingsMenuItem label={copy.menuAbout} onClick={() => router.push(routes.about)} />
        <SettingsMenuItem label={copy.menuTerms} onClick={() => router.push(routes.terms)} />
        <SettingsMenuItem label={copy.menuPrivacy} onClick={() => router.push(routes.privacy)} />
        <SettingsMenuItem label={copy.menuLicenses} onClick={() => router.push(routes.licenses)} />
      </nav>
    </div>
  );
}
