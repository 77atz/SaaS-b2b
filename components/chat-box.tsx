'use client';

import { useState, type FormEvent } from 'react';
import { useDemo } from './demo-provider';

export function ChatBox() {
  const { messages, addChatMessage } = useDemo();
  const [input, setInput] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = input.trim();

    if (!content) {
      return;
    }

    addChatMessage(content);
    setInput('');
    setNotice('Message enregistré localement. Aucune réponse IA n’est générée dans cette version front-end.');
  }

  return (
    <section className="chat-panel glass-card" aria-labelledby="chat-panel-title">
      <div className="panel-header">
        <div>
          <h2 id="chat-panel-title">Conversation de démonstration</h2>
          <p>Les messages sont conservés dans le stockage local de votre navigateur.</p>
        </div>
        <span className="status-badge active">Local</span>
      </div>

      <div className="chat-log" role="log" aria-live="polite" aria-label="Messages de la conversation">
        {messages.length === 0 ? (
          <div className="empty-state chat-empty">
            <span className="empty-icon" aria-hidden="true">✦</span>
            <h3>Commencez une conversation de démo</h3>
            <p>Le formulaire teste l’ajout local d’un message, sans appel IA.</p>
          </div>
        ) : (
          messages.map((message) => (
            <article key={message.id} className={`chat-message ${message.role}`}>
              <div className="chat-message-meta">
                <strong>{message.role === 'user' ? 'Vous' : 'Assistant IA'}</strong>
                <time dateTime={message.created_at}>{message.created_at.slice(11, 16)}</time>
              </div>
              <p>{message.content}</p>
            </article>
          ))
        )}
      </div>

      {notice ? <p className="form-success" role="status">{notice}</p> : null}

      <form className="chat-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="chat-message">Votre message</label>
          <textarea
            id="chat-message"
            name="message"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ex. Testez l’ajout d’un message local…"
            rows={4}
            maxLength={4000}
            required
          />
        </div>
        <button className="button primary" type="submit" disabled={!input.trim()}>
          Enregistrer le message
        </button>
      </form>
      <p className="chat-note">Cette version ne contient ni API ni connecteur IA.</p>
    </section>
  );
}
