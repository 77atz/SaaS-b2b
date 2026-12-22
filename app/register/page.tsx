import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth-form';
import { AuthLayout } from '@/components/auth-layout';

export const metadata: Metadata = { title: 'Créer un compte' };

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Lancez votre opération B2B."
      description="Créez un compte pour gérer vos clients, générer des clés API et parler à votre moteur IA."
    >
      <AuthForm mode="register" />
    </AuthLayout>
  );
}
