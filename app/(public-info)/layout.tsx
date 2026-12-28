import type { ReactNode } from 'react';

export default function PublicInfoLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', padding: 'clamp(1rem, 4vw, 3rem)', lineHeight: 1.8 }}>
      <header style={{ maxWidth: 860, margin: '0 auto 2rem' }}>
        <a href="/landing" style={{ color: '#0C6478', fontWeight: 700 }}>Exam Mada — Accueil</a>
      </header>
      <main style={{ maxWidth: 860, margin: '0 auto', background: '#fff', padding: 'clamp(1.25rem, 4vw, 3rem)', borderRadius: 24, border: '1px solid #e2e8f0', display: 'grid', gap: '1.25rem' }}>
        {children}
      </main>
      <footer style={{ maxWidth: 860, margin: '2rem auto 0', display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#0C6478' }}>
        <a href="/a-propos">À propos</a>
        <a href="/guides">Guides pratiques</a>
        <a href="/faq">Questions fréquentes</a>
        <a href="/contact">Contact</a>
        <a href="/confidentialite">Confidentialité</a>
      </footer>
    </div>
  );
}
