import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Big Christmas Tree',
  description: 'A luxury holiday experience wrapped in midnight velvet and shimmering light.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-night text-cream">{children}</body>
    </html>
  );
}
