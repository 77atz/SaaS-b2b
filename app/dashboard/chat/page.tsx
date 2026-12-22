'use client';

import { ChatBox } from '@/components/chat-box';
import { DashboardShell } from '@/components/dashboard-shell';
import { PageHeader } from '@/components/page-header';

export default function ChatPage() {
  return (
    <DashboardShell active="chat">
      <PageHeader
        eyebrow="Chat — démo locale"
        title="Votre espace de conversation."
        description="Testez l’enregistrement local des messages, sans connecter de moteur IA."
      />
      <ChatBox />
    </DashboardShell>
  );
}
