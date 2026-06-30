import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Team Feud — Company Team Building Game',
  description: 'A Family-Feud-style team building game generator for company events.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-feud-navy text-white">{children}</body>
    </html>
  );
}
