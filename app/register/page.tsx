import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';
import { AuthLayout } from '@/components/auth-layout';

export const metadata: Metadata = { title: 'Créer un compte' };

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Créez votre espace Nexus."
      description="Explorez une interface SaaS moderne avec des données de démonstration locales."
    >
      <AuthForm mode="register" />
    </AuthLayout>
  );
}
