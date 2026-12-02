import type { ReactNode } from 'react';
import Footer from '@/components/common/Footer';
import type { Role } from '@/constants/routes';

export default function TabLayout({ role, children }: { role: Role; children: ReactNode }) {
  return (
    <>
      <main className="px-content-safe flex min-h-0 flex-1 flex-col overflow-y-auto pb-6.25">
        {children}
      </main>
      <Footer role={role} />
    </>
  );
}
