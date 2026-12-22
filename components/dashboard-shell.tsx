'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useDemo } from './demo-provider';
import { Icon, type IconName } from './icon';
import { LogoutButton } from './logout-button';

export type DashboardSection = 'overview' | 'clients' | 'api-keys' | 'chat';

const links: Array<{ href: string; label: string; id: DashboardSection; icon: IconName }> = [
  { href: '/dashboard', label: 'Vue d’ensemble', id: 'overview', icon: 'overview' },
  { href: '/dashboard/clients', label: 'Clients', id: 'clients', icon: 'clients' },
  { href: '/dashboard/api-keys', label: 'Clés API', id: 'api-keys', icon: 'keys' },
  { href: '/dashboard/chat', label: 'Assistant', id: 'chat', icon: 'chat' },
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
    return <div className="app-shell"><div className="demo-loading glass-panel">Chargement de votre espace…</div></div>;
  }

  if (!user) {
    return <div className="app-shell"><div className="demo-loading glass-panel">Redirection vers la connexion…</div></div>;
  }

  return (
    <div className="app-shell">
      <aside className="sidebar glass-panel">
        <Link href="/dashboard" className="brand sidebar-brand" aria-label="Nexus B2B — tableau de bord">
          <span className="brand-mark" />
          <span>Nexus <em>B2B</em></span>
        </Link>

        <div className="workspace-card">
          <span className="workspace-avatar">N</span>
          <div><strong>Nexus Workspace</strong><small>Démo locale</small></div>
          <span className="workspace-chevron" aria-hidden="true">⌄</span>
        </div>

        <nav className="sidebar-nav" aria-label="Navigation du tableau de bord">
          <span className="nav-section-label">Espace de travail</span>
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={active === link.id ? 'sidebar-link active' : 'sidebar-link'}
              aria-current={active === link.id ? 'page' : undefined}
            >
              <Icon name={link.icon} />
              <span>{link.label}</span>
              {active === link.id ? <span className="nav-indicator" /> : null}
            </Link>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-note glass-card">
          <span className="status-dot" />
          <strong>Mode démo</strong>
          <p>Vos données restent dans ce navigateur.</p>
        </div>
        <div className="sidebar-user">
          <span className="user-avatar">{user.email.slice(0, 1).toUpperCase()}</span>
          <div className="user-details"><strong>{user.email}</strong><small>Compte local</small></div>
          <LogoutButton />
        </div>
      </aside>

      <div className="app-content">
        <main className="dashboard-main">
          <p className="demo-notice">Nexus démo · aucune donnée n’est envoyée à un serveur.</p>
          {children}
        </main>
      </div>
    </div>
  );
}
