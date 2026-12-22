'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useDemo } from './demo-provider';

type AuthFormProps = {
  mode: 'login' | 'register';
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { login } = useDemo();
  const [error, setError] = useState<string | null>(null);
  const isLogin = mode === 'login';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim().toLowerCase();
    const password = String(data.get('password') ?? '');

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Saisis une adresse email valide.');
      return;
    }

    if (!isLogin && password.length < 8) {
      setError('Le mot de passe de démo doit contenir au moins 8 caractères.');
      return;
    }

    if (!password) {
      setError('Saisis un mot de passe.');
      return;
    }

    login(email);
    router.push('/dashboard');
  }

  return (
    <div className="auth-card glass-card">
      <div className="auth-card-heading">
        <span className="eyebrow">{isLogin ? 'Accès démo' : 'Nouvel espace de démo'}</span>
        <h1>{isLogin ? 'Heureux de vous revoir' : 'Créez votre compte démo'}</h1>
        <p>
          {isLogin
            ? 'Entrez vos identifiants pour explorer l’interface front-end.'
            : 'Créez une session locale pour explorer les interactions du prototype.'}
        </p>
      </div>
      <form className="stack-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor={`${mode}-email`}>Adresse email</label>
          <input
            id={`${mode}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vous@entreprise.com"
            required
          />
        </div>
        <div className="field">
          <label htmlFor={`${mode}-password`}>Mot de passe</label>
          <input
            id={`${mode}-password`}
            name="password"
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            minLength={isLogin ? undefined : 8}
            placeholder={isLogin ? 'N’importe quel mot de passe' : '8 caractères minimum'}
            required
          />
        </div>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button className="button primary full-width" type="submit">
          {isLogin ? 'Explorer le dashboard' : 'Créer la démo locale'}
        </button>
      </form>
      <p className="demo-notice">Aucun backend : la session est simulée dans votre navigateur.</p>
      <p className="auth-switch">
        {isLogin ? 'Pas encore de démo ?' : 'Déjà une démo ?'}{' '}
        <Link href={isLogin ? '/register' : '/login'}>
          {isLogin ? 'Créer une démo' : 'Se connecter'}
        </Link>
      </p>
    </div>
  );
}
