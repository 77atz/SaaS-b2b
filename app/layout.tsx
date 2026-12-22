import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DemoProvider } from '@/components/demo-provider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Nexus B2B — Front-end interactif',
    template: '%s · Nexus B2B',
  },
  description: 'Prototype front-end Next.js interactif pour clients, clés API et chat.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
