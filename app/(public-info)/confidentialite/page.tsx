import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Politique de confidentialité | Exam Mada', description: 'Informations sur les données et la publicité.' };

export default function PrivacyPage() {
  return (
    <>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.7rem)', fontWeight: 800 }}>Politique de confidentialité</h1>
      <p>Cette page présente les principales catégories de données utilisées par Exam Mada et les informations relatives à la publicité sur ses pages publiques.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Données et utilisation</h2>
      <p>Selon les fonctionnalités utilisées et votre rôle, la plateforme peut traiter des informations de compte, d’identification, de dossier d’examen, de documents, de résultats et de suivi des paiements. Ces informations permettent de fournir les fonctionnalités correspondantes. Le navigateur conserve des informations de session afin de maintenir la connexion à votre espace.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Publicité Google AdSense</h2>
      <p>Lorsque la publicité sera activée, Google et ses partenaires pourront utiliser des cookies, des identifiants et des informations techniques comme votre adresse IP pour diffuser et mesurer les annonces. Des tiers peuvent placer ou lire des cookies dans votre navigateur. La personnalisation publicitaire dépend de vos choix et des règles applicables.</p>
      <p>Consultez <a style={{ color: '#0C6478', textDecoration: 'underline' }} href="https://policies.google.com/technologies/partner-sites?hl=fr">la page de Google sur l’utilisation des données de sites partenaires</a> et <a style={{ color: '#0C6478', textDecoration: 'underline' }} href="https://myadcenter.google.com/">Mes préférences publicitaires</a>. Vous pouvez aussi gérer les cookies dans votre navigateur.</p>
      <p>La diffusion publicitaire doit rester désactivée dans les espaces de connexion, les dossiers des candidats, les résultats et les parcours de paiement. Elle ne doit pas être activée pour les publics mineurs sans examen des règles applicables.</p>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Questions et demandes relatives aux données</h2>
      <p>Pour les demandes relatives à vos informations personnelles, contactez votre établissement ou le responsable habilité par un canal privé. Pour les questions techniques non confidentielles, consultez la <a style={{ color: '#0C6478', textDecoration: 'underline' }} href="/contact">page Contact</a>.</p>
    </>
  );
}
