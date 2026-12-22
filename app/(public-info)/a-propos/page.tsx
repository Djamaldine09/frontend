import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'À propos | Exam Mada', description: 'Présentation de la plateforme de gestion des examens nationaux.' };

export default function AboutPage() {
  return (
    <>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.7rem)', fontWeight: 800 }}>À propos d’Exam Mada</h1>
      <p>Exam Mada est une plateforme numérique de gestion des examens nationaux à Madagascar. Elle vise à simplifier les démarches des candidats et le suivi administratif des examens.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Pour les candidats</h2>
      <p>Les candidats peuvent utiliser leur espace pour suivre leur dossier, consulter les informations disponibles concernant leur examen et retrouver leurs documents ou résultats lorsqu’ils sont mis à disposition.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Pour les établissements</h2>
      <p>La plateforme propose des outils de gestion des dossiers, des examens, des centres et des résultats selon les droits accordés à chaque utilisateur.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Bien préparer ses démarches</h2>
      <p>Vérifiez l’orthographe de vos informations avant de déposer un dossier. Conservez vos justificatifs et consultez les consignes officielles de votre établissement pour les dates, pièces à fournir et conditions d’inscription. Ne communiquez jamais vos identifiants à un tiers.</p>
      <p>Les informations affichées sur le site ne remplacent pas les instructions officielles des autorités compétentes.</p>
    </>
  );
}
