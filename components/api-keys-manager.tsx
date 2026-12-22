'use client';

import { useState, type FormEvent } from 'react';
import type { ApiKeyRecord } from '@/lib/types';
import { useDemo } from './demo-provider';

export function ApiKeysManager() {
  const { apiKeys, createApiKey, revokeApiKey } = useDemo();
  const [secret, setSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setCopied(false);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();

    if (!name) {
      setError('Le nom de la clé est obligatoire.');
      return;
    }

    const result = createApiKey(name);
    setSecret(result.secret);
    form.reset();
    setSuccess('Clé de démo générée. Elle est factice et ne fonctionne sur aucun serveur.');
  }

  function handleRevoke(apiKey: ApiKeyRecord) {
    if (!window.confirm(`Révoquer la clé « ${apiKey.name} » ?`)) {
      return;
    }

    revokeApiKey(apiKey.id);
    setError(null);
    setSuccess('Clé de démo révoquée localement.');
  }

  async function copySecret() {
    if (!secret || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
    } catch {
      setError('La copie automatique a échoué. Sélectionnez la clé manuellement.');
    }
  }

  const activeCount = apiKeys.filter((apiKey) => !apiKey.revoked_at).length;

  return (
    <div className="stack-layout">
      {secret ? (
        <section className="secret-box glass-card" aria-labelledby="secret-title">
          <div>
            <span className="eyebrow">Démo locale</span>
            <h2 id="secret-title">Votre clé factice est prête</h2>
            <p>Cette valeur sert uniquement à tester l’interface. Elle n’est envoyée à aucun backend.</p>
          </div>
          <code className="secret-value">{secret}</code>
          <button className="button secondary" type="button" onClick={copySecret}>
            {copied ? 'Copiée' : 'Copier la clé'}
          </button>
        </section>
      ) : null}

      <section className="panel glass-card" aria-labelledby="api-keys-panel-title">
        <div className="panel-header">
          <div>
            <h2 id="api-keys-panel-title">Clés API de démonstration</h2>
            <p>Générez et révoquez des clés factices pour tester les interactions visuelles.</p>
          </div>
          <span className="badge">{activeCount} active{activeCount > 1 ? 's' : ''}</span>
        </div>

        <form className="inline-form key-form" onSubmit={handleCreate}>
          <div className="field">
            <label htmlFor="key-name">Nom de la clé</label>
            <input id="key-name" name="name" placeholder="Ex. Intégration démo" required maxLength={80} />
          </div>
          <button className="button primary" type="submit">Générer une clé</button>
        </form>

        {error ? <p className="form-error" role="alert">{error}</p> : null}
        {success ? <p className="form-success" role="status">{success}</p> : null}

        {apiKeys.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">⌁</span>
            <h3>Aucune clé API</h3>
            <p>Créez une clé factice pour tester la génération et la révocation.</p>
          </div>
        ) : (
          <ul className="record-list">
            {apiKeys.map((apiKey) => (
              <li key={apiKey.id} className="record-item">
                <div className="record-main">
                  <div className="record-title-row">
                    <h3>{apiKey.name}</h3>
                    <span className={apiKey.revoked_at ? 'status-badge revoked' : 'status-badge active'}>
                      {apiKey.revoked_at ? 'Révoquée' : 'Active'}
                    </span>
                  </div>
                  <code>{apiKey.prefix}…</code>
                  <p>Dernière utilisation : jamais — démo locale</p>
                </div>
                <div className="record-meta">
                  <time dateTime={apiKey.created_at}>Créée le {apiKey.created_at.slice(0, 10)}</time>
                  {!apiKey.revoked_at ? (
                    <button
                      className="button danger ghost small"
                      type="button"
                      onClick={() => handleRevoke(apiKey)}
                    >
                      Révoquer
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
