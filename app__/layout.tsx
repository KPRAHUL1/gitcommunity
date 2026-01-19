'use client';

import './globals.css';
import { Inter } from 'next/font/google';
import { SessionProvider } from 'next-auth/react';
import { SignInButton } from '@/components/auth/signin-button';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <div className="relative">
            <div className="absolute top-4 right-4 z-50">
              <SignInButton />
            </div>
            {children}
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}