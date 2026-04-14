import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ConcertWait — Fun Things To Do Before The Show!',
  description: 'Discover fun activities, games, and ideas to keep you entertained while waiting at concerts!',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
