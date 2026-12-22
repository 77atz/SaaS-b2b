'use client';

import Link from 'next/link';
import { DashboardShell } from '@/components/dashboard-shell';
import { useDemo } from '@/components/demo-provider';
import { PageHeader } from '@/components/page-header';
import { TiltCard } from '@/components/tilt-card';
import type { ActivityRecord } from '@/lib/types';

export default function DashboardPage() {
  const { clients, apiKeys, messages } = useDemo();
  const activeKeys = apiKeys.filter((apiKey) => !apiKey.revoked_at).length;
  const activities: ActivityRecord[] = [
    ...clients.map((client) => ({
      id: client.id,
      type: 'client' as const,
      label: client.name,
      created_at: client.created_at,
    })),
    ...apiKeys.map((apiKey) => ({
      id: apiKey.id,
      type: 'api_key' as const,
      label: apiKey.name,
      created_at: apiKey.created_at,
    })),
    ...messages.map((message) => ({
      id: message.id,
      type: 'message' as const,
      label: message.role,
      created_at: message.created_at,
    })),
  ]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 8);

  return (
    <DashboardShell active="overview">
      <PageHeader
        eyebrow="Vue d’ensemble de la démo"
        title="Votre interface en orbite."
        description="Explorez les statistiques et l’activité générées par vos interactions locales."
        action={<Link href="/dashboard/clients" className="button primary">Gérer les clients</Link>}
      />

      <div className="stats-grid">
        <TiltCard className="stat-card">
          <span className="stat-label">Clients locaux</span>
          <strong>{clients.length}</strong>
          <Link href="/dashboard/clients">Ouvrir le répertoire <span aria-hidden="true">→</span></Link>
        </TiltCard>
        <TiltCard className="stat-card">
          <span className="stat-label">Clés factices actives</span>
          <strong>{activeKeys}</strong>
          <Link href="/dashboard/api-keys">Gérer les clés <span aria-hidden="true">→</span></Link>
        </TiltCard>
        <TiltCard className="stat-card">
          <span className="stat-label">Messages locaux</span>
          <strong>{messages.length}</strong>
          <Link href="/dashboard/chat">Ouvrir le chat <span aria-hidden="true">→</span></Link>
        </TiltCard>
      </div>

      <TiltCard className="panel activity-panel">
        <div className="panel-header">
          <div>
            <h2>Activité récente</h2>
            <p>Les derniers éléments ajoutés dans ce navigateur.</p>
          </div>
          <span className="badge">8 maximum</span>
        </div>
        {activities.length === 0 ? (
          <div className="empty-state compact">
            <span className="empty-icon" aria-hidden="true">◇</span>
            <h3>Votre activité apparaîtra ici</h3>
            <p>Créez un client ou enregistrez un message pour démarrer la démo.</p>
          </div>
        ) : (
          <ul className="activity-list">
            {activities.map((activity) => {
              const title = activity.type === 'client'
                ? 'Client ajouté'
                : activity.type === 'api_key'
                  ? 'Clé factice créée'
                  : activity.label === 'assistant'
                    ? 'Réponse IA reçue'
                    : 'Message utilisateur';

              return (
                <li key={`${activity.type}-${activity.id}`} className="activity-item">
                  <span className={`activity-icon ${activity.type}`} aria-hidden="true">
                    {activity.type === 'client' ? 'C' : activity.type === 'api_key' ? 'K' : 'IA'}
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{activity.label}</p>
                  </div>
                  <time dateTime={activity.created_at}>{activity.created_at.slice(0, 10)}</time>
                </li>
              );
            })}
          </ul>
        )}
      </TiltCard>
    </DashboardShell>
  );
}
