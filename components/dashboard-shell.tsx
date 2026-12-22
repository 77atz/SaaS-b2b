'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useDemo } from './demo-provider';
import { LogoutButton } from './logout-button';

export type DashboardSection = 'overview' | 'clients' | 'api-keys' | 'chat';

const links: Array<{ href: string; label: string; id: DashboardSection }> = [
  { href: '/dashboard', label: 'Vue d’ensemble', id: 'overview' },
  { href: '/dashboard/clients', label: 'Clients', id: 'clients' },
  { href: '/dashboard/api-keys', label: 'Clés API', id: 'api-keys' },
  { href: '/dashboard/chat', label: 'Assistant IA', id: 'chat' },
];

type DashboardShellProps = {
  active: DashboardSection;
  children: ReactNode;
};

export function DashboardShell({ active, children }: DashboardShellProps) {
  const router = useRouter();
  const { user, hydrated } = useDemo();

  useEffect(() => {
    if (hydrated && !user) {
      router.replace('/login');
    }
  }, [hydrated, user, router]);

  if (!hydrated) {
    return <div className="app-shell"><div className="demo-loading glass-panel">Chargement de la démo…</div></div>;
  }

  if (!user) {
    return <div className="app-shell"><div className="demo-loading glass-panel">Redirection vers la connexion…</div></div>;
  }

  return (
    <div className="app-shell">
      <header className="topbar glass-panel">
        <Link href="/dashboard" className="brand" aria-label="Nexus B2B — tableau de bord">
          <span className="brand-mark" />
          <span>Nexus <em>B2B</em></span>
        </Link>
        <nav className="dashboard-nav" aria-label="Navigation du tableau de bord">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={active === link.id ? 'nav-link active' : 'nav-link'}
              aria-current={active === link.id ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="topbar-actions">
          <span className="user-email" title={user.email}>{user.email}</span>
          <LogoutButton />
        </div>
      </header>
      <main className="dashboard-main">
        <p className="demo-notice">Démo front-end : les données restent dans ce navigateur.</p>
        {children}
      </main>
    </div>
  );
}
