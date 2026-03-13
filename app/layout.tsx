import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AnimatedBackground from '@/components/AnimatedBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Utkarsh Vikram Singh | Portfolio',
  description: 'MS CSE @ Penn State University | Ex-Amazon | Ex-STL',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} text-slate-200 antialiased`}>
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}