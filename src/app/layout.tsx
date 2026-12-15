import type { Metadata, Viewport } from 'next';
import { Providers } from './providers';
import { GlobalOverlayHost, Toaster } from '@/components';
import AuthSessionListener from '@/components/auth/AuthSessionListener';
import './globals.css';

export const metadata: Metadata = {
  title: 'OogaChaka',
  description: 'OogaChaka client',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-dvh">
        <Providers>
          <AuthSessionListener />
          <div className="mx-auto flex h-dvh w-full flex-col overflow-hidden shadow-lg">
            {children}
          </div>
          <GlobalOverlayHost />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
