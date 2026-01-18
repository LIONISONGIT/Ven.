import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import AIChatBot from '../components/AIChatBot';

export const metadata: Metadata = {
  title: 'Ven. | Discover Campus Events',
  description: 'The community-first event discovery platform for students.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <AIChatBot />
      </body>
    </html>
  );
}
