import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';
import { AuthLayout } from '@/components/auth-layout';

export const metadata: Metadata = { title: 'Connexion' };

export default function LoginPage() {
  return (
    <AuthLayout
      title="Retrouvez votre espace Nexus."
      description="Votre chat, vos clients et vos outils vous attendent dans une interface sombre et fluide."
    >
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
