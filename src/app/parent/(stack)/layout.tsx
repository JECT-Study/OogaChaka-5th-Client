import RoleGuard from '@/components/auth/RoleGuard';
import StackLayout from '@/components/layout/StackLayout';

export default function ParentStackLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="parent">
      <StackLayout>{children}</StackLayout>
    </RoleGuard>
  );
}
