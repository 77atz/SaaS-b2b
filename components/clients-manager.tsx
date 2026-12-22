'use client';

import { useState, type FormEvent } from 'react';
import type { ClientRecord } from '@/lib/types';
import { useDemo } from './demo-provider';

export function ClientsManager() {
  const { clients, addClient, deleteClient } = useDemo();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim().toLowerCase();
    const company = String(data.get('company') ?? '').trim();

    if (!name) {
      setError('Le nom du client est obligatoire.');
      return;
    }

    addClient({
      name,
      email: email || null,
      company: company || null,
    });
    form.reset();
    setSuccess('Client de démonstration ajouté localement.');
  }

  function handleDelete(client: ClientRecord) {
    if (!window.confirm(`Supprimer le client « ${client.name} » ?`)) {
      return;
    }

    deleteClient(client.id);
    setError(null);
    setSuccess('Client supprimé de la démo locale.');
  }

  return (
    <section className="panel glass-card" aria-labelledby="clients-panel-title">
      <div className="panel-header">
        <div>
          <h2 id="clients-panel-title">Répertoire clients</h2>
          <p>Créez, consultez et supprimez des clients dans la démo locale.</p>
        </div>
        <span className="badge">{clients.length} client{clients.length > 1 ? 's' : ''}</span>
      </div>

      <form className="inline-form client-form" onSubmit={handleCreate}>
        <div className="field">
          <label htmlFor="client-name">Nom</label>
          <input id="client-name" name="name" placeholder="Nom du contact" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="client-email">Email</label>
          <input id="client-email" name="email" type="email" placeholder="contact@client.com" />
        </div>
        <div className="field">
          <label htmlFor="client-company">Entreprise</label>
          <input id="client-company" name="company" placeholder="Nom de l’entreprise" maxLength={160} />
        </div>
        <button className="button primary" type="submit">Ajouter le client</button>
      </form>

      {error ? <p className="form-error" role="alert">{error}</p> : null}
      {success ? <p className="form-success" role="status">{success}</p> : null}

      {clients.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">◇</span>
          <h3>Aucun client pour le moment</h3>
          <p>Utilisez le formulaire ci-dessus pour tester l’interaction locale.</p>
        </div>
      ) : (
        <ul className="record-list">
          {clients.map((client) => (
            <li key={client.id} className="record-item">
              <div className="record-main">
                <h3>{client.name}</h3>
                <p>{client.company ?? 'Entreprise non renseignée'}</p>
                {client.email ? <a href={`mailto:${client.email}`}>{client.email}</a> : null}
              </div>
              <div className="record-meta">
                <time dateTime={client.created_at}>{client.created_at.slice(0, 10)}</time>
                <button
                  className="button danger ghost small"
                  type="button"
                  onClick={() => handleDelete(client)}
                >
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
