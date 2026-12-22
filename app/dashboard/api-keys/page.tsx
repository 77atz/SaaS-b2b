'use client';

import { ApiKeysManager } from '@/components/api-keys-manager';
import { DashboardShell } from '@/components/dashboard-shell';
import { PageHeader } from '@/components/page-header';

export default function ApiKeysPage() {
  return (
    <DashboardShell active="api-keys">
      <PageHeader
        eyebrow="Clés API — démo"
        title="Des clés factices à tester."
        description="Générez et révoquez des valeurs locales pour explorer les interactions, sans backend."
      />
      <ApiKeysManager />
    </DashboardShell>
  );
}
