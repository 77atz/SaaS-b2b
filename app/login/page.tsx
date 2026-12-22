import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';
import { AuthLayout } from '@/components/auth-layout';

export const metadata: Metadata = { title: 'Connexion' };

export default function LoginPage() {
  return (
    <AuthLayout
      title="Retrouvez votre espace de travail."
      description="Clients, clés API et conversations IA vous attendent dans un dashboard privé et sécurisé."
    >
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
