'use client';
import './globals.css';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import LayoutWrapper from '@/components/layout/LayoutWrapper';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={i18n.language}>
      <body className="antialiased font-sans bg-gray-50">
        <I18nextProvider i18n={i18n}>
          <LayoutWrapper>{children}</LayoutWrapper>
        </I18nextProvider>
      </body>
    </html>
  );
}
