'use client';

import ServiceInfoScreen from '@/components/settings/common/ServiceInfoScreen';
import { ROUTES } from '@/constants';

export default function ParentServiceInfoPage() {
  return (
    <ServiceInfoScreen
      routes={{
        about: ROUTES.parent.settingsServiceAbout,
        terms: ROUTES.parent.settingsServiceTerms,
        privacy: ROUTES.parent.settingsServicePrivacy,
        licenses: ROUTES.parent.settingsServiceLicenses,
      }}
    />
  );
}
