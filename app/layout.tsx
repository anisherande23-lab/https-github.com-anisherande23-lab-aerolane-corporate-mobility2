import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AEROLANE | Corporate Employee Mobility',
  description: 'Dedicated employee transportation for Pune businesses. Professional drivers, dependable fleet operations and clear corporate billing.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
