/**
 * Root Layout Component
 * 
 * This is the root layout component that wraps all pages in the ConducoAI frontend.
 * It sets up the basic HTML structure, metadata, and global styles.
 * 
 * @component
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';

// Configure Inter font with Latin subset for better performance
const inter = Inter({ subsets: ['latin'] });

// Metadata for the application - used for SEO and browser display
export const metadata: Metadata = {
  title: 'ConducoAI - AI Workforce Platform',
  description: 'AI-powered workforce platform for enterprise automation',
};

/**
 * Root layout component that provides the base HTML structure and wraps with providers
 * 
 * @param children - Child components/pages to render
 * @returns JSX element with HTML structure, font configuration, and providers
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Set up HTML document with English language and Inter font
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
