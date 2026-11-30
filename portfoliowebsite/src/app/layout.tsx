// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: 'Ruturaj Ghumkar — Software Engineer',
  description: 'Ruturaj Ghumkar is a software engineer building scalable full-stack applications, backend services, and AI-powered developer infrastructure.',
  icons: {
    icon: '/icon.svg',
  },
  keywords: ['Ruturaj Ghumkar', 'Software Engineer', 'Portfolio', 'TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL'],
  openGraph: {
    title: 'Ruturaj Ghumkar — Software Engineer',
    description: 'Scalable full-stack applications, backend services, and AI-powered developer infrastructure.',
    siteName: 'Ruturaj Ghumkar Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ruturaj Ghumkar — Software Engineer',
    description: 'Selected work, experience, and projects by Ruturaj Ghumkar.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${inter.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}