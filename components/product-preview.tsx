import { Icon } from './icon';

export function ProductPreview() {
  return (
    <div className="product-preview glass-card" aria-label="Aperçu de l’interface Nexus">
      <div className="preview-topbar">
        <div className="preview-dots" aria-hidden="true"><span /><span /><span /></div>
        <span>Nexus Workspace</span>
        <span className="preview-badge">Aperçu</span>
      </div>
      <div className="preview-body">
        <aside className="preview-sidebar" aria-hidden="true">
          <div className="preview-brand"><span className="brand-mark" /><span>Nexus</span></div>
          <div className="preview-nav">
            <span className="active"><Icon name="chat" />Assistant</span>
            <span><Icon name="clients" />Clients</span>
            <span><Icon name="keys" />Clés API</span>
          </div>
          <div className="preview-side-card"><Icon name="spark" /><strong>Mode démo</strong><small>100 % local</small></div>
        </aside>
        <div className="preview-chat">
          <div className="preview-chat-header">
            <div><span className="status-dot" /><strong>Assistant Nexus</strong></div>
            <span className="preview-status">En ligne</span>
          </div>
          <div className="preview-messages">
            <div className="preview-message assistant">
              <span className="message-avatar">N</span>
              <div><strong>Nexus</strong><p>Bonjour, comment puis-je vous aider à avancer aujourd’hui ?</p></div>
            </div>
            <div className="preview-message user">
              <div><strong>Vous</strong><p>Je veux donner vie à mon prochain projet SaaS.</p></div>
            </div>
            <div className="preview-message assistant">
              <span className="message-avatar">N</span>
              <div><strong>Nexus</strong><p>Commençons par une direction visuelle claire, puis structurons vos fonctionnalités.</p></div>
            </div>
          </div>
          <div className="preview-composer">
            <span>Écrivez votre message…</span>
            <span className="preview-send"><Icon name="arrow" size={16} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
