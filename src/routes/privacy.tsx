import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/i18n/LangContext";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Revers Canada" },
      {
        name: "description",
        content:
          "Politique de confidentialité de Revers Canada : informations collectées, formulaire de contact, infolettre, dons et stockage local.",
      },
      { property: "og:title", content: "Politique de confidentialité — Revers Canada" },
      {
        property: "og:description",
        content: "Comment Revers Canada traite vos informations.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { lang } = useLang();
  const updated =
    lang === "fr" ? "Dernière mise à jour : 8 décembre 2026" : lang === "es" ? "Última actualización: 8 de diciembre de 2026" : "Last updated: December 8, 2026";

  return (
    <>
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-display text-5xl sm:text-6xl">
            {lang === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
          </h1>
          <p className="mt-3 text-sm text-white/70">{updated}</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-ink sm:px-6">
          {lang === "fr" ? <FrContent /> : lang === "es" ? <EsContent /> : <EnContent />}
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-[color:var(--teal-deep)]">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function FrContent() {
  return (
    <>
      <Block title="Introduction">
        <p>
          Revers Canada respecte votre vie privée. Cette politique explique quelles informations
          nous collectons sur notre site, comment elles sont utilisées et conservées.
        </p>
      </Block>
      <Block title="Informations collectées">
        <p>
          Nous collectons uniquement les informations que vous nous fournissez volontairement via
          nos formulaires (contact, infolettre, intention de don) : nom, courriel, téléphone,
          message et préférences de don.
        </p>
      </Block>
      <Block title="Formulaire de contact">
        <p>
          Lorsque vous utilisez notre formulaire de contact, vos informations (nom, courriel,
          téléphone optionnel, sujet et message) peuvent être enregistrées dans une base de
          données sécurisée afin d'être traitées par l'équipe de Revers Canada. Si
          l'enregistrement échoue, le formulaire affiche une erreur et ne redirige pas
          vers une adresse courriel non vérifiée.
        </p>
      </Block>
      <Block title="Infolettre">
        <p>
          Votre adresse courriel, votre langue et votre consentement explicite sont enregistrés dans une
          base de données sécurisée pour permettre un suivi ultérieur. Les notifications transactionnelles sont envoyées par SMTP côté serveur lorsque le service est configuré. Vous pouvez retirer votre consentement au moyen du lien sécurisé prévu dans le message.
        </p>
      </Block>
      <Block title="Dons et paiements">
        <p>
          Votre intention de don (montant, fréquence, devise) est enregistrée dans une base de
          données sécurisée. Les paiements sont traités de manière sécurisée par Stripe (mode
          test ou production). REVERS CANADA ne collecte ni ne stocke aucune donnée de carte
          bancaire — celles-ci sont saisies directement sur les pages sécurisées de Stripe.
          Après un paiement, nous pouvons conserver le statut du paiement, l'identifiant
          Stripe, et l'adresse courriel transmise par Stripe.
        </p>
        <p className="font-semibold text-ink">
          Ce courriel ou cette confirmation ne constitue pas un reçu fiscal officiel.
        </p>
      </Block>
      <Block title="Stockage local temporaire">
        <p>
          Le stockage local (localStorage) mémorise la langue, le choix de témoins et la fermeture du
          message de bienvenue. Pour éviter les doublons de formulaire, le stockage de session conserve
          uniquement un UUID et une empreinte SHA-256 du contenu soumis; le contenu du formulaire n'est
          pas enregistré dans ce stockage. Les demandes de don et d'infolettre sont confirmées par le
          serveur. Vous pouvez effacer ces choix dans les paramètres de votre navigateur.
        </p>
      </Block>
      <Block title="Sécurité">
        <p>
          Nous mettons en place des mesures raisonnables pour protéger les informations qui nous
          sont confiées. Aucune méthode de transmission sur Internet n'est cependant sécurisée à
          100 %.
        </p>
      </Block>
      <Block title="Finalités des renseignements">
        <p>
          Les renseignements du formulaire de contact servent à répondre à votre demande, à
          l'orienter vers le bon service et à assurer le suivi demandé. Les données d'infolettre
          servent uniquement aux communications auxquelles vous avez consenti. Les données de don
          servent à enregistrer et traiter votre intention de don et le paiement associé.
        </p>
      </Block>
      <Block title="Témoins, stockage local et outils de suivi">
        <p>
          Le site utilise le stockage local strictement nécessaire pour mémoriser la langue choisie
          et votre préférence de consentement. Aucun outil facultatif d'analyse ou de publicité
          n'est actuellement activé. Aucun outil facultatif ne doit être chargé avant votre accord.
          Vous pouvez refuser les options ou retirer votre consentement à tout moment avec le bouton
          « Paramètres des témoins » affiché en bas de page.
        </p>
      </Block>
      <Block title="Responsable de la protection des renseignements personnels">
        <p>
          Pierre Lévesque, président de REVERS CANADA, est le responsable de la protection des
          renseignements personnels. Vous pouvez le joindre par le formulaire de contact ou au
          514-825-2825, à l'adresse 5505 Rue Irwin, LaSalle, QC H8N 1A1, Canada.
        </p>
      </Block>
      <Block title="Vos droits et leur exercice">
        <p>
          Vous pouvez demander l'accès à vos renseignements personnels, leur rectification ou leur
          suppression, et retirer un consentement que vous avez donné. Dans le formulaire de
          contact, choisissez « Accès, rectification, suppression ou retrait du consentement ».
          Nous vérifierons votre identité avant de traiter la demande. N'envoyez pas de dossier
          familial, de document judiciaire ni de renseignement sensible concernant un enfant dans
          le formulaire.
        </p>
      </Block>
      <Block title="Conservation">
        <p>
          Les renseignements sont conservés pendant la durée nécessaire aux finalités déclarées et
          selon les obligations légales applicables. Les durées précises par catégorie de dossier
          doivent être confirmées dans le calendrier de conservation de REVERS CANADA.
        </p>
      </Block>
      <Block title="Contact">
        <p>
          REVERS CANADA<br />
          5505 Rue Irwin<br />
          LaSalle, QC H8N 1A1, Canada<br />

          <a className="underline" href="tel:5148252825">514-825-2825</a>
        </p>
      </Block>
    </>
  );
}

function EsContent() {
  return (
    <>
      <Block title="Introducción">
        <p>REVERS CANADA respeta su privacidad. Esta política explica qué información recopilamos, para qué la utilizamos y cómo puede ejercer sus derechos.</p>
      </Block>
      <Block title="Información y finalidades">
        <p>Los datos del formulario de contacto sirven para responder y orientar su solicitud. Los datos del boletín se utilizan únicamente para comunicaciones consentidas. Los datos de donación sirven para registrar y procesar la intención de donar y el pago asociado.</p>
      </Block>
      <Block title="Boletín">
        <p>Su correo electrónico, idioma, estado y consentimiento explícito se guardan para administrar la suscripción. Las notificaciones transaccionales se envían mediante SMTP del lado del servidor cuando está configurado. Puede retirar su consentimiento mediante el enlace seguro del mensaje.</p>
      </Block>
      <Block title="Cookies y seguimiento">
        <p>El sitio utiliza almacenamiento local estrictamente necesario para recordar el idioma y su preferencia de consentimiento. Actualmente no hay herramientas opcionales de análisis ni publicidad activadas. Ninguna herramienta opcional debe cargarse antes de su consentimiento. Puede rechazar las opciones o retirar su consentimiento mediante «Configuración de cookies» al pie de la página.</p>
      </Block>
      <Block title="Responsable de privacidad">
        <p>Pierre Lévesque, presidente de REVERS CANADA, es el responsable de la protección de la información personal. Puede contactarlo mediante el formulario de contacto o al 514-825-2825, 5505 Rue Irwin, LaSalle, QC H8N 1A1, Canadá.</p>
      </Block>
      <Block title="Sus derechos">
        <p>Puede solicitar acceso a su información personal, su corrección o eliminación, y retirar un consentimiento otorgado. En el formulario de contacto, seleccione «Acceso, corrección, eliminación o retirada del consentimiento». Verificaremos su identidad antes de tramitar la solicitud. No incluya expedientes familiares, documentos judiciales ni información sensible sobre niños en el formulario.</p>
      </Block>
      <Block title="Almacenamiento local y de sesión">
        <p>El almacenamiento local recuerda el idioma, la preferencia de cookies y el cierre del mensaje de bienvenida. Para evitar solicitudes de contacto duplicadas, el almacenamiento de sesión conserva únicamente un UUID y una huella SHA-256 del contenido enviado; el contenido del formulario no se guarda allí.</p>
      </Block>
      <Block title="Conservación">
        <p>La información se conserva durante el tiempo necesario para las finalidades declaradas y las obligaciones legales aplicables. Los plazos exactos por categoría deben confirmarse en el calendario de conservación de REVERS CANADA.</p>
      </Block>
      <Block title="Seguridad">
        <p>Aplicamos medidas razonables para proteger la información. Sin embargo, ningún método de transmisión por Internet es 100 % seguro.</p>
      </Block>
      <Block title="Contacto">
        <p>REVERS CANADA<br />5505 Rue Irwin<br />LaSalle, QC H8N 1A1, Canadá<br /><a className="underline" href="tel:5148252825">514-825-2825</a></p>
      </Block>
    </>
  );
}

function EnContent() {
  return (
    <>
      <Block title="Introduction">
        <p>
          Revers Canada respects your privacy. This policy explains what information we collect,
          how it is used, and how it is stored.
        </p>
      </Block>
      <Block title="Information collected">
        <p>
          We only collect information you voluntarily provide via our forms (contact, newsletter,
          donation intent): name, email, phone, message and donation preferences.
        </p>
      </Block>
      <Block title="Contact form">
        <p>
          When you use our contact form, your information (name, email, optional phone, subject
          and message) may be stored in a secure database so the Revers Canada team can review
          it. If storage fails, the form displays an error rather than claiming success.
        </p>
      </Block>
      <Block title="Newsletter">
        <p>
          Your email, language and explicit consent are stored in a secure database so we can follow
          up later. Transactional notifications are sent through server-side SMTP when configured. You can
          withdraw consent and unsubscribe using the secure link provided in the message.
        </p>
      </Block>
      <Block title="Donations and payments">
        <p>
          Your donation intent (amount, frequency, currency) is stored in a secure database.
          Payments are processed securely by Stripe (test or production mode). REVERS CANADA
          does not collect or store any credit card data — card details are entered directly
          on Stripe's secure pages. After a payment, we may keep the payment status, the
          Stripe identifier, and the email address provided to Stripe.
        </p>
        <p className="font-semibold text-ink">
          This email or confirmation does not constitute an official tax receipt.
        </p>
      </Block>
      <Block title="Temporary local storage">
        <p>
          localStorage remembers your language, cookie choice and welcome-popup dismissal. To prevent
          duplicate contact submissions, session storage keeps only a UUID and a SHA-256 fingerprint
          of the submitted content; the form content itself is not stored there. Donation and newsletter
          requests are confirmed by the server. You can clear these choices in your browser settings.
        </p>
      </Block>
      <Block title="Security">
        <p>
          We apply reasonable measures to protect the information entrusted to us. However, no
          internet transmission method is 100% secure.
        </p>
      </Block>
      <Block title="Purposes of processing">
        <p>
          Contact details are used to answer your request, route it to the appropriate service and
          provide the follow-up you requested. Newsletter details are used only for communications
          you consented to. Donation details are used to record and process your donation intent and
          associated payment.
        </p>
      </Block>
      <Block title="Cookies, local storage and tracking">
        <p>
          The site uses strictly necessary local storage to remember your language choice and
          consent preference. No optional analytics or advertising tool is currently enabled.
          Optional tools must not load before you consent. You can reject optional tools or withdraw
          consent at any time using the Cookie settings control at the bottom of the page.
        </p>
      </Block>
      <Block title="Privacy officer">
        <p>
          Pierre Lévesque, President of REVERS CANADA, is responsible for the protection of
          personal information. Contact him through the contact form or at 514-825-2825, 5505 Rue
          Irwin, LaSalle, QC H8N 1A1, Canada.
        </p>
      </Block>
      <Block title="Your rights and how to exercise them">
        <p>
          You may request access to your personal information, correction or deletion, and withdraw
          consent you previously gave. On the contact form, select “Access, correction, deletion or
          consent withdrawal”. We will verify your identity before processing the request. Do not
          include family case files, court documents or sensitive information about a child in the
          form.
        </p>
      </Block>
      <Block title="Retention">
        <p>
          Information is retained only as long as needed for the stated purposes and applicable
          legal obligations. Exact periods for each record category must be confirmed in REVERS
          CANADA's retention schedule.
        </p>
      </Block>
      <Block title="Contact">
        <p>
          REVERS CANADA<br />
          5505 Rue Irwin<br />
          LaSalle, QC H8N 1A1, Canada<br />
          <a className="underline" href="tel:5148252825">514-825-2825</a>
        </p>
      </Block>
    </>
  );
}
