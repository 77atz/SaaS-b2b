'use client';

import { ClientsManager } from '@/components/clients-manager';
import { DashboardShell } from '@/components/dashboard-shell';
import { PageHeader } from '@/components/page-header';

export default function ClientsPage() {
  return (
    <DashboardShell active="clients">
      <PageHeader
        eyebrow="Gestion clients — démo"
        title="Vos clients, sans friction."
        description="Créez et supprimez des contacts localement pour tester l’interface."
      />
      <ClientsManager />
    </DashboardShell>
  );
}
