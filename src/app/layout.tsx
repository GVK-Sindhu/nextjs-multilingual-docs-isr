import './globals.css';
import { Providers } from './providers';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';

export const metadata = {
  title: 'Next.js Multilingual Docs',
  description: 'A high-performance documentation portal.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
