import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact | Exam Mada', description: 'Signaler un problème technique ou proposer une amélioration.' };

export default function ContactPage() {
  return (
    <>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.7rem)', fontWeight: 800 }}>Contact</h1>
      <p>Vous souhaitez signaler un problème technique ou proposer une amélioration d’Exam Mada ? Vous pouvez utiliser le dépôt public du projet sur GitHub.</p>
      <p><a style={{ color: '#0C6478', fontWeight: 700, textDecoration: 'underline' }} href="https://github.com/Djamaldine09/frontend/issues/new" target="_blank" rel="noopener noreferrer">Signaler un problème sur GitHub</a></p>
      <p>Décrivez le problème rencontré, la page concernée et les étapes permettant de le reproduire. Les signalements GitHub sont publics : ne publiez pas de données personnelles, de résultats, de justificatifs, de mots de passe ou d’informations de paiement.</p>
      <p>Pour une question concernant votre dossier d’examen ou vos données personnelles, adressez-vous à votre établissement ou au responsable habilité par un canal privé.</p>
    </>
  );
}
