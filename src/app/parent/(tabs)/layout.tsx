import RoleGuard from '@/components/auth/RoleGuard';
import TabLayout from '@/components/layout/TabLayout';

export default function ParentTabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="parent">
      <TabLayout role="parent">{children}</TabLayout>
    </RoleGuard>
  );
}
