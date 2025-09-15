import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'FairDraw - Thematic Blockchain-Verified Lotteries',
  description: 'Create and participate in themed lotteries securely verified on the blockchain',
  openGraph: {
    title: 'FairDraw',
    description: 'Thematic Blockchain-Verified Lotteries, Crafted by You',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
