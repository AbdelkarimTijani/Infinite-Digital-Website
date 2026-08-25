import React from 'react';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Infinite Digital LLC | Enterprise Cloud Infrastructure & Software Engineering',
    template: '%s | Infinite Digital LLC',
  },
  description:
    'Infinite Digital LLC is a US Registered Limited Liability Company based in Kalispell, Montana, providing cloud infrastructure hosting, application configuration, multimedia support pipelines, and remote IT maintenance.',
  keywords: [
    'Infinite Digital LLC',
    'Cloud Infrastructure Montana',
    'Software Publisher US',
    'Remote IT Maintenance',
    'Application Configuration',
    'Multimedia Pipeline Infrastructure',
    'US LLC Software Provider',
  ],
  metadataBase: new URL('https://infinite-digital.co'),
  openGraph: {
    title: 'Infinite Digital LLC | Corporate Infrastructure & Software Engineering',
    description:
      'Official corporate portal of Infinite Digital LLC. Enterprise software publishing, cloud delivery networks, and high-availability remote infrastructure support.',
    url: 'https://infinite-digital.co',
    siteName: 'Infinite Digital LLC',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.jpg',
    shortcut: '/favicon.jpg',
    apple: '/favicon.jpg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-600 antialiased font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
