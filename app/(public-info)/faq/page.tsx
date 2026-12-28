import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Questions fréquentes | Exam Mada',
  description: 'Aide publique sur les comptes, dossiers, convocations, résultats et problèmes techniques.',
};

const link = { color: '#0C6478', textDecoration: 'underline' };

export default function FaqPage() {
  return (
    <>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.7rem)', fontWeight: 800 }}>Questions fréquentes</h1>
      <p>Retrouvez ici des réponses générales aux questions sur Exam Mada. Pour toute démarche administrative, les consignes officielles de votre établissement restent prioritaires.</p>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Comment accéder à mon espace candidat ?</h2>
        <p>Depuis la <a href="/landing" style={link}>page d’accueil</a>, choisissez la connexion si vous disposez déjà d’un compte ou l’inscription si votre situation le permet. Utilisez vos propres identifiants et vérifiez que vous êtes sur le domaine exammada.site avant de saisir des données.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Que faire si j’ai oublié mon mot de passe ?</h2>
        <p>Utilisez la page <a href="/forgot-password" style={link}>Mot de passe oublié</a>. Suivez les instructions affichées ; si vous ne recevez rien, vérifiez votre adresse et les courriers indésirables avant de demander une aide technique. Ne transmettez jamais votre mot de passe ou un code de vérification à une autre personne.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Mon dossier est incomplet. Que dois-je faire ?</h2>
        <p>Consultez les exigences transmises par votre établissement, vérifiez les documents demandés et contactez le service habilité en cas d’erreur. Le <a href="/guides#dossier" style={link}>guide de préparation du dossier</a> donne une méthode pour organiser ces vérifications.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Comment consulter les résultats ?</h2>
        <p>Sur la <a href="/resultats/public" style={link}>page de résultats</a>, saisissez le matricule du candidat concerné. Les données disponibles dépendent des publications effectuées. Si la recherche échoue, vérifiez l’identifiant et la date de publication avant de contacter le service compétent.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Où trouver mon centre ou mes horaires ?</h2>
        <p>Consultez la convocation et les informations transmises par votre établissement. En cas de différence, demandez une confirmation au service responsable ; ne vous fiez pas à une date ou une adresse trouvée dans une publication non officielle.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Comment signaler un problème technique ?</h2>
        <p>Notez la page, le message d’erreur et le moment où le problème survient. Consultez la <a href="/contact" style={link}>page Contact</a> pour trouver le canal de signalement. Ne partagez pas de données personnelles ni de documents d’examen sur un espace public.</p>
      </section>
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Comment sont utilisées mes données ?</h2>
        <p>La <a href="/confidentialite" style={link}>politique de confidentialité</a> présente les catégories de données utilisées par la plateforme. Pour une demande spécifique à votre dossier, contactez votre établissement ou le responsable habilité par un moyen privé.</p>
      </section>
    </>
  );
}
