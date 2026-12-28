'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.replace('/dashboard');
      } else {
        router.replace('/landing');
      }
    }
  }, [user, isLoading, router]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', minHeight: '100vh' }}>
      <div className="animate-spin" style={{ width: 32, height: 32, border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
      <p>Bienvenue sur Exam Mada, plateforme de gestion des examens.</p>
      <a href="/landing" style={{ color: '#0C6478', textDecoration: 'underline', fontWeight: 600 }}>Accéder à l’accueil public</a>
      <a href="/guides" style={{ color: '#0C6478', textDecoration: 'underline' }}>Lire les guides pratiques</a>
    </div>
  );
}
