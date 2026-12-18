import { Link } from '../components/RouterLink';
import { COMPANY_INFO } from '../data/catalogue';

export type LegalPageType =
  | 'mentions-legales'
  | 'confidentialite'
  | 'conditions-utilisation'
  | 'cgv';

const LEGAL_TABS: Array<{ id: LegalPageType; label: string; to: string }> = [
  { id: 'mentions-legales', label: 'Mentions légales', to: '/mentions-legales' },
  { id: 'confidentialite', label: 'Politique de confidentialité', to: '/confidentialite' },
  {
    id: 'conditions-utilisation',
    label: "Conditions d'utilisation",
    to: '/conditions-utilisation',
  },
  { id: 'cgv', label: 'Conditions générales de vente', to: '/cgv' },
];

export function LegalPage({ type }: { type: LegalPageType }) {
  const currentTab = LEGAL_TABS.find((t) => t.id === type) || LEGAL_TABS[0];

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <section className="bg-[#1C1917] text-white py-12 border-b border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
            Informations réglementaires · Eloydis
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            {currentTab.label}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <nav aria-label="Pages légales" className="flex flex-wrap gap-2">
          {LEGAL_TABS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.to}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                tab.id === type
                  ? 'bg-[#E85D04] text-white'
                  : 'bg-white border border-[#E7E1D8] text-[#1C1917] hover:border-[#E85D04]'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <article className="rounded-2xl border border-[#E7E1D8] bg-white p-6 sm:p-10 space-y-6 text-sm text-[#44403C] leading-relaxed shadow-xs">
          {type === 'mentions-legales' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">1. Éditeur du site</h2>
                <p>
                  Le présent site est édité par la société <strong>{COMPANY_INFO.legalName}</strong>
                  , entreprise familiale fondée en 2012.
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Siège social :</strong> {COMPANY_INFO.address}
                  </li>
                  <li>
                    <strong>Téléphone :</strong> {COMPANY_INFO.phone}
                  </li>
                  <li>
                    <strong>Adresse e-mail :</strong> {COMPANY_INFO.email}
                  </li>
                  <li>
                    <strong>Forme juridique &amp; capital :</strong> SARL — [À compléter par le
                    client : montant du capital social]
                  </li>
                  <li>
                    <strong>Immatriculation :</strong> [À compléter par le client : SIRET, RCS
                    Épinal, N° TVA intracommunautaire]
                  </li>
                  <li>
                    <strong>Directeur de la publication :</strong> [À compléter par le client : nom
                    et prénom du gérant]
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">2. Hébergement</h2>
                <p>
                  [À compléter par le client selon l&apos;hébergeur retenu lors de la mise en
                  production : raison sociale, adresse et téléphone de l&apos;hébergeur].
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  3. Propriété intellectuelle
                </h2>
                <p>
                  La marque, le logo Eloydis, les textes, mises en page et extraits du catalogue
                  2025 sont la propriété exclusive d&apos;Eloydis ou font l&apos;objet
                  d&apos;autorisations d&apos;utilisation. Toute reproduction ou représentation sans
                  accord préalable écrit est interdite.
                </p>
              </section>
            </>
          )}

          {type === 'confidentialite' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  1. Responsable du traitement
                </h2>
                <p>
                  Les données personnelles collectées via les formulaires de devis et de contact du
                  site sont traitées par <strong>{COMPANY_INFO.legalName}</strong>,{' '}
                  {COMPANY_INFO.address} ({COMPANY_INFO.email}).
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  2. Données collectées et finalités
                </h2>
                <p>
                  Nous collectons uniquement les données que vous saisissez volontairement (nom
                  complet, société, type d&apos;activité, département, adresse e-mail, téléphone,
                  liste de produits souhaités et message) afin de :
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Établir et vous transmettre un devis personnalisé ;</li>
                  <li>Répondre à vos demandes de renseignements commerciaux ou logistiques ;</li>
                  <li>Organiser le retrait de vos commandes à Éloyes ou le passage d&apos;un commercial.</li>
                </ul>
                <p>
                  Ce site ne comporte aucun compte client en ligne ni paiement bancaire, et ne
                  dépose aucun cookie publicitaire ou de pistage tiers.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  3. Durée de conservation &amp; droits RGPD
                </h2>
                <p>
                  Vos données sont conservées le temps nécessaire à la gestion de la relation
                  commerciale et dans le respect des obligations légales applicables. Conformément
                  au RGPD et à la loi Informatique et Libertés, vous disposez d&apos;un droit
                  d&apos;accès, de rectification, d&apos;effacement et d&apos;opposition en écrivant à{' '}
                  <a href={COMPANY_INFO.emailHref} className="font-bold text-[#E85D04] underline">
                    {COMPANY_INFO.email}
                  </a>{' '}
                  ou par courrier au {COMPANY_INFO.address}.
                </p>
              </section>
            </>
          )}

          {type === 'conditions-utilisation' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  1. Objet du site vitrine et du catalogue
                </h2>
                <p>
                  Le site d&apos;Eloydis présente l&apos;activité de l&apos;entreprise ainsi que les
                  références de son catalogue 2025 à destination des métiers de bouche, associations
                  et particuliers. Le site n&apos;est pas une boutique marchande en ligne : aucun
                  prix n&apos;est affiché et aucune transaction financière n&apos;est réalisée en
                  ligne.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  2. Exactitude des informations
                </h2>
                <p>
                  Les visuels d&apos;illustration ne sont pas contractuels. Malgré le soin apporté à
                  la transcription du catalogue 2025, certaines caractéristiques (calibrages,
                  métrages selon arrivage, disponibilité fabricant) sont confirmées lors de
                  l&apos;établissement du devis écrit par notre équipe.
                </p>
              </section>
            </>
          )}

          {type === 'cgv' && (
            <>
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  1. Champ d&apos;application et fonctionnement sur devis
                </h2>
                <p>
                  Les présentes conditions encadrent les propositions commerciales et ventes
                  conclues par <strong>{COMPANY_INFO.legalName}</strong> auprès des professionnels
                  des métiers de bouche, des associations et des particuliers. Tout tarif est établi
                  exclusivement sur devis préalable en fonction des références et quantités
                  demandées.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  2. Commandes, délais spécifiques et réglementation
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Gammes sur commande :</strong> la gamme fraîche, les machines et petits
                    matériels sont fournis sur commande (contacter votre commercial). La gamme BIO
                    et certains articles personnalisés (serviettes, sets, nappes) nécessitent un
                    délai minimum de 3 semaines.
                  </li>
                  <li>
                    <strong>Alcools dénaturés :</strong> fourniture strictement réservée aux clients
                    disposant d&apos;un code UTI (à demander auprès des douanes de votre
                    département).
                  </li>
                  <li>
                    <strong>Retrait des commandes à Éloyes (associations &amp; particuliers) :</strong>{' '}
                    toute commande doit être passée au minimum 24 h à l&apos;avance. Retrait au{' '}
                    {COMPANY_INFO.address} le mardi (9h–12h et 14h–18h) et le vendredi (9h–12h).
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                  3. Livraison, règlement et réclamations
                </h2>
                <p>
                  [À compléter par le client : modalités de franco/port sur les 21 départements
                  couverts, délais de règlement professionnels, pénalités de retard et juridiction
                  compétente (Tribunal de commerce d&apos;Épinal)].
                </p>
              </section>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
