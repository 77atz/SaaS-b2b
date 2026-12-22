import Link from 'next/link';
import { OrbitalVisual } from '@/components/orbital-visual';
import { TiltCard } from '@/components/tilt-card';

const features = [
  {
    icon: '◇',
    title: 'Clients interactifs',
    description: 'Créez, listez et supprimez des clients de démonstration dans votre navigateur.',
  },
  {
    icon: '⌁',
    title: 'Clés factices',
    description: 'Générez et révoquez des valeurs locales pour tester les interactions visuelles.',
  },
  {
    icon: '✦',
    title: 'Chat local',
    description: 'Enregistrez des messages dans le stockage local, sans connecter de moteur IA.',
  },
  {
    icon: '⬡',
    title: 'Navigation réactive',
    description: 'Dashboard, formulaires, cartes interactives et animations CSS sont inclus.',
  },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Nexus B2B — accueil">
          <span className="brand-mark" />
          <span>Nexus <em>B2B</em></span>
        </Link>
        <nav className="site-nav" aria-label="Navigation principale">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <Link href="/login">Connexion démo</Link>
          <Link href="/register" className="button primary small">Commencer</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">Prototype front-end Next.js</span>
            <h1>Vos clients, vos API et votre IA <span className="gradient-text">en orbite.</span></h1>
            <p>
              Nexus B2B est une interface cliquable complète : dashboard, gestion clients,
              clés factices et chat local, dans une expérience sombre et accessible.
            </p>
            <div className="hero-actions">
              <Link href="/register" className="button primary">Créer ma démo</Link>
              <Link href="/login" className="button secondary">Explorer la démo</Link>
            </div>
            <ul className="hero-points">
              <li>Next.js 16</li>
              <li>React 19</li>
              <li>100 % front-end</li>
            </ul>
          </div>
          <OrbitalVisual />
        </section>

        <section id="fonctionnalites" className="feature-section" aria-labelledby="features-title">
          <div className="section-heading">
            <span className="eyebrow">Interactif, sans backend</span>
            <h2 id="features-title">Une interface, pas une maquette statique.</h2>
            <p>Les boutons et formulaires fonctionnent avec des données locales de démonstration.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <TiltCard key={feature.title} className="feature-card">
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </TiltCard>
            ))}
          </div>
        </section>

        <section className="cta-band glass-card">
          <div>
            <span className="eyebrow">Prêt à explorer</span>
            <h2>Ouvrez votre dashboard de démonstration.</h2>
            <p>Aucune inscription réelle et aucune donnée envoyée à un serveur.</p>
          </div>
          <Link href="/register" className="button primary">Lancer la démo</Link>
        </section>
      </main>

      <footer className="site-footer">
        <span>Nexus B2B — front-end</span>
        <span>Next.js · React · TypeScript · CSS</span>
      </footer>
    </div>
  );
}
