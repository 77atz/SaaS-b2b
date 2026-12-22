'use client';

import { useState, type FormEvent } from 'react';
import { useDemo } from './demo-provider';
import { Icon } from './icon';

const suggestions = ['Préparer un email client', 'Brainstormer un nom de SaaS', 'Structurer mon dashboard'];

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

  function chooseSuggestion(value: string) {
    setInput(value);
    setNotice(null);
  }

  return (
    <section className="chat-panel glass-card" aria-labelledby="chat-panel-title">
      <div className="chat-panel-header">
        <div className="chat-agent">
          <span className="agent-avatar"><Icon name="spark" size={20} /></span>
          <div>
            <strong id="chat-panel-title">Assistant Nexus</strong>
            <span><span className="status-dot" />Démo locale</span>
          </div>
        </div>
        <span className="status-badge active">Prêt</span>
      </div>

      <div className="chat-log" role="log" aria-live="polite" aria-label="Messages de la conversation">
        {messages.length === 0 ? (
          <div className="empty-state chat-empty">
            <span className="chat-empty-orb"><Icon name="spark" size={28} /></span>
            <h3>Qu’allons-nous créer ?</h3>
            <p>Commencez une conversation de démo ou choisissez une suggestion.</p>
            <div className="chat-suggestions">
              {suggestions.map((suggestion) => (
                <button key={suggestion} type="button" onClick={() => chooseSuggestion(suggestion)}>
                  {suggestion}<Icon name="arrow" size={14} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <article key={message.id} className={`chat-message ${message.role}`}>
              {message.role === 'assistant' ? <span className="message-avatar">N</span> : null}
              <div className="chat-message-body">
                <div className="chat-message-meta">
                  <strong>{message.role === 'user' ? 'Vous' : 'Nexus'}</strong>
                  <time dateTime={message.created_at}>{message.created_at.slice(11, 16)}</time>
                </div>
                <p>{message.content}</p>
              </div>
            </article>
          ))
        )}
      </div>

      {notice ? <p className="form-success chat-notice" role="status">{notice}</p> : null}

      <form className="chat-form" onSubmit={handleSubmit}>
        <div className="composer glass-card">
          <label htmlFor="chat-message" className="sr-only">Votre message</label>
          <textarea
            id="chat-message"
            name="message"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Écrivez votre message…"
            rows={3}
            maxLength={4000}
            required
          />
          <div className="composer-footer">
            <span>Local · aucune IA connectée</span>
            <button className="composer-send" type="submit" disabled={!input.trim()}>
              <Icon name="send" size={16} />
              <span>Envoyer</span>
            </button>
          </div>
        </div>
      </form>
      <p className="chat-note">Cette version ne contient ni API ni connecteur IA.</p>
    </section>
  );
}
