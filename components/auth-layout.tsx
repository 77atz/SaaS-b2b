import Link from 'next/link';
import type { ReactNode } from 'react';
import { ProductPreview } from './product-preview';

type AuthLayoutProps = {
  children: ReactNode;
  title: string;
  description: string;
};

export function AuthLayout({ children, title, description }: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <section className="auth-visual" aria-label="Présentation de Nexus B2B">
        <Link href="/" className="brand" aria-label="Nexus B2B — accueil">
          <span className="brand-mark" />
          <span>Nexus <em>B2B</em></span>
        </Link>
        <ProductPreview />
        <div className="auth-visual-copy">
          <span className="eyebrow">Votre opération, en orbite</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </section>
      <section className="auth-form-side">
        {children}
        <Link href="/" className="back-link">← Retour à l’accueil</Link>
      </section>
    </main>
  );
}
