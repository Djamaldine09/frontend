import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guides pratiques pour les examens | Exam Mada',
  description: 'Conseils pour préparer son dossier, réviser, vérifier sa convocation et consulter ses résultats à Madagascar.',
};

const link = { color: '#0C6478', textDecoration: 'underline' };

export default function GuidesPage() {
  return (
    <>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.7rem)', fontWeight: 800 }}>Guides pratiques pour préparer vos examens</h1>
      <p>Ce guide est destiné aux candidats et à leurs familles. Il propose des méthodes concrètes pour organiser les démarches et les révisions. Les calendriers, documents obligatoires, barèmes et autres modalités varient selon les examens : vérifiez toujours les instructions de votre établissement ou de l’autorité compétente.</p>
      <nav aria-label="Sommaire des guides">
        <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc' }}>
          <li><a href="#dossier" style={link}>Constituer son dossier</a></li>
          <li><a href="#revisions" style={link}>Organiser ses révisions</a></li>
          <li><a href="#convocation" style={link}>Vérifier sa convocation</a></li>
          <li><a href="#resultats" style={link}>Consulter ses résultats</a></li>
        </ul>
      </nav>

      <section id="dossier">
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>1. Constituer son dossier avant l’inscription</h2>
        <p>Demandez la liste officielle des pièces à fournir. Créez une liste personnelle avec trois colonnes : document demandé, disponible et transmis. Notez également les dates indiquées par votre établissement. Cela permet de repérer une pièce manquante avant la date limite.</p>
        <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc' }}>
          <li>Comparez votre nom, votre prénom et votre date de naissance avec vos documents d’identité.</li>
          <li>Si une copie numérique est demandée, vérifiez qu’elle est entière, lisible et dans le format accepté.</li>
          <li>Conservez une copie personnelle des documents transmis et les justificatifs de dépôt ou de paiement, le cas échéant.</li>
          <li>En cas de différence entre deux documents, renseignez-vous auprès de votre établissement avant d’envoyer le dossier.</li>
        </ul>
        <p>Ne communiquez pas vos justificatifs sur les réseaux sociaux ou dans un formulaire dont l’origine est inconnue. Lorsque vous disposez d’un compte Exam Mada, utilisez les fonctionnalités de votre espace candidat et contactez votre établissement si une étape reste bloquée.</p>
      </section>

      <section id="revisions">
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>2. Organiser ses révisions sans s’épuiser</h2>
        <p>Commencez par lister les matières et chapitres de votre programme. Pour chaque chapitre, essayez de répondre sans regarder le cours à deux ou trois questions. Classez-les ensuite en trois catégories : compris, à revoir, et à reprendre depuis le début. Répartissez davantage de temps sur les deux dernières catégories.</p>
        <p>Voici un exemple de séance d’une heure, adaptable à votre rythme et à vos besoins :</p>
        <ol style={{ paddingLeft: '1.5rem', listStyle: 'decimal' }}>
          <li>10 minutes : retrouver de mémoire les notions vues auparavant.</li>
          <li>20 minutes : résoudre un exercice ou travailler un sujet autorisé sans regarder la correction.</li>
          <li>15 minutes : relire la leçon et comprendre chaque erreur.</li>
          <li>10 minutes : refaire une question difficile sans aide.</li>
          <li>5 minutes : noter les prochaines notions à réviser.</li>
        </ol>
        <p>Alternez les matières, prévoyez des pauses et revenez quelques jours plus tard sur les questions difficiles. L’objectif est de savoir expliquer un raisonnement et de corriger ses erreurs, pas seulement de relire un grand nombre de pages. Utilisez les sujets et ressources autorisés par votre enseignant.</p>
      </section>

      <section id="convocation">
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>3. Vérifier sa convocation et préparer le déplacement</h2>
        <p>Lorsque votre convocation est disponible, vérifiez votre identité, le centre, les dates et les horaires indiqués. Si votre établissement demande une version imprimée, préparez-la à l’avance et conservez-la dans un endroit accessible. Ne modifiez jamais vous-même les informations figurant sur le document.</p>
        <p>Repérez le trajet vers le centre, prévoyez une marge raisonnable selon vos moyens de transport et préparez le matériel explicitement autorisé. En cas de document manquant, d’erreur d’identité ou de changement de centre, demandez une confirmation à votre établissement ou au service responsable avant de vous déplacer.</p>
      </section>

      <section id="resultats">
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>4. Consulter ses résultats de façon responsable</h2>
        <p>Exam Mada propose une page de consultation des résultats publiés. Lorsque votre résultat est disponible, saisissez votre matricule tel qu’il apparaît sur vos documents. Si aucun résultat n’est trouvé, vérifiez l’orthographe du matricule puis renseignez-vous sur la publication officielle. Une absence de résultat ne signifie pas automatiquement un échec.</p>
        <p>Évitez de publier votre matricule, vos notes ou vos justificatifs dans des commentaires publics. Pour obtenir une attestation ou contester une information, suivez les procédures de votre établissement ou de l’autorité compétente.</p>
        <p><a href="/resultats/public" style={link}>Consulter les résultats publiés</a> · <a href="/faq" style={link}>Lire les questions fréquentes</a></p>
      </section>
    </>
  );
}
