import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Handshake,
  HeartHandshake,
  MapPin,
  Phone,
  Search,
  Truck,
  Users,
} from 'lucide-react';
import { Link } from '../components/RouterLink';
import {
  CATALOGUE_DATA,
  COMPANY_INFO,
  COVERED_DEPARTMENTS,
  DepartmentCoverage,
} from '../data/catalogue';

type RegionFilter = 'Toutes' | DepartmentCoverage['region'];

const REGIONS: RegionFilter[] = [
  'Toutes',
  'Grand Est',
  'Bourgogne-Franche-Comté',
  'Auvergne-Rhône-Alpes',
  'Hauts-de-France',
];

const MILESTONES = [
  {
    tag: '2012 · Fondation',
    title: 'Création d’Eloydis à Éloyes',
    text: 'Naissance de l’entreprise familiale dans les Vosges avec l’ambition d’offrir aux artisans des métiers de bouche un approvisionnement fiable et proche.',
  },
  {
    tag: 'Proximité · 21 départements',
    title: 'Déploiement commercial régional',
    text: 'Constitution d’une équipe de conseillers sur le terrain couvrant le Grand-Est, la Bourgogne-Franche-Comté, l’Ain, l’Aisne et le Rhône.',
  },
  {
    tag: `Catalogue 2025 · ${CATALOGUE_DATA.meta.categories} gammes`,
    title: 'Une offre complète pour le laboratoire',
    text: 'Des boyaux et épices jusqu’aux barquettes scellables, sacs sous vide, coutellerie professionnelle et équipements de vitrine ou de laboratoire.',
  },
];

export function CompanyPage() {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('Toutes');
  const [deptSearch, setDeptSearch] = useState('');

  const filteredDepartments = useMemo(() => {
    const q = deptSearch.trim().toLowerCase();
    return COVERED_DEPARTMENTS.filter((d) => {
      const regionMatch = selectedRegion === 'Toutes' || d.region === selectedRegion;
      const searchMatch =
        !q ||
        d.code.includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q);
      return regionMatch && searchMatch;
    });
  }, [selectedRegion, deptSearch]);

  const exactSingleMatch = useMemo(() => {
    if (deptSearch.trim().length < 2) return null;
    return filteredDepartments.length === 1 ? filteredDepartments[0] : null;
  }, [deptSearch, filteredDepartments]);

  return (
    <div className="bg-[#F4F1EC]">
      {/* Page header */}
      <section className="bg-[#1C1917] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
            L&apos;entreprise · Fondée en 2012
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Une maison familiale vosgienne au service des artisans du goût
          </h1>
          <p className="text-[#D6D3D1] text-base sm:text-lg max-w-2xl leading-relaxed">
            Implantée à Éloyes (88510), Eloydis fournit les professionnels des métiers de bouche,
            les associations et les particuliers en consommables, assaisonnements, coutellerie et
            équipements de laboratoire.
          </p>
        </div>
      </section>

      {/* Story + Warehouse Visual */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 text-[#44403C] leading-relaxed">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
              01 · Notre histoire
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Une équipe familiale engagée depuis 2012
            </h2>
            <p>
              Née en 2012 dans les Vosges, Eloydis s&apos;est construite sur une conviction claire :
              apporter aux bouchers, charcutiers et traiteurs un interlocuteur unique, fiable et
              réactif pour l&apos;ensemble de leurs fournitures hors matière première carnée.
            </p>
            <p>
              Depuis notre plateforme située au{' '}
              <strong className="text-[#1C1917]">{COMPANY_INFO.address}</strong>, notre équipe
              administrative assure les devis, le conseil téléphonique et la préparation des
              enlèvements, tandis que nos commerciaux visitent régulièrement nos clients dans
              leurs ateliers.
            </p>
            <div className="rounded-2xl border border-[#E7E1D8] bg-white p-5 space-y-2">
              <p className="font-serif text-lg font-bold text-[#1C1917]">
                Ce que nous distribuons (sans vente de viande)
              </p>
              <p className="text-sm text-[#57534E]">
                Boyaux naturels et Nalos, épices complètes et simples, marinades, additifs,
                emballages froids/chauds/biosourcés/alu/carton, sacs sous vide, papier boucherie,
                coutellerie professionnelle, équipements de protection, hygiène et machines sur
                commande.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E7E1D8] bg-white shadow-sm">
              <img
                src="/src/assets/images/about_vosges_entrepot_1797592191638.jpg"
                alt="Équipe et stockage Eloydis à Éloyes dans les Vosges"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-5 border-t border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="font-bold text-[#1C1917] inline-flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                  Siège &amp; dépôt : 3bis ZI de la Plaine, 88510 Éloyes
                </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-bold text-[#E85D04] hover:underline tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones strip */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MILESTONES.map((step) => (
              <div
                key={step.tag}
                className="rounded-2xl border border-[#E7E1D8] bg-white p-6 space-y-2.5"
              >
                <p className="font-mono text-xs font-bold text-[#E85D04]">{step.tag}</p>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">{step.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments recap */}
      <section className="py-16 bg-white border-y border-[#E7E1D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
              02 · Nos valeurs
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Qualité, service, proximité et confiance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Qualité constante',
                text: 'Sélection exigeante des calibres de boyaux, des épices et de la coutellerie (Giesser, Victorinox, Fischer, Swibo).',
              },
              {
                icon: Handshake,
                title: 'Conseil métier',
                text: 'Aide au choix des dosages, films scellables compatibles Manupack, sacs sous vide et machines adaptées à votre débit.',
              },
              {
                icon: Truck,
                title: 'Présence terrain',
                text: 'Une équipe commerciale dédiée sur 21 départements et une équipe administrative joignable à Éloyes.',
              },
              {
                icon: HeartHandshake,
                title: 'Esprit familial',
                text: 'Des relations directes et durables fondées sur l’écoute, la disponibilité et la transparence des devis.',
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] p-6 space-y-3"
                >
                  <Icon className="h-6 w-6 text-[#E85D04]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold text-[#1C1917]">{val.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pour qui ? */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
              03 · Pour qui ?
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Des solutions adaptées à chaque profil
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-[#E7E1D8] p-7 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-[#FFF3EB] text-[#E85D04] flex items-center justify-center">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                Professionnels des métiers de bouche
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Bouchers, charcutiers, traiteurs, restaurateurs et boulangers-pâtissiers.
                Conditionnements professionnels, suivi par votre commercial de secteur et devis
                adaptés à vos volumes.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E1D8] p-7 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-[#FFF3EB] text-[#E85D04] flex items-center justify-center">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                Associations &amp; événements
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Barquettes repas, vaisselle jetable, serviettes, nappes, sacs isothermes, épices et
                ficelles pour vos kermesses, banquets et manifestations locales.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E1D8] p-7 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-[#FFF3EB] text-[#E85D04] flex items-center justify-center">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                Particuliers &amp; charcuterie maison
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Accès à nos boyaux, épices, sacs sous vide et couteaux professionnels. Commande
                minimum <strong>24 h à l&apos;avance</strong>, retrait à Éloyes le{' '}
                <strong>mardi (9h–12h et 14h–18h)</strong> et le{' '}
                <strong>vendredi (9h–12h)</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Territory Section */}
      <section id="territoire" className="py-16 sm:py-20 bg-white border-t border-[#E7E1D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                04 · Secteur commercial
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
                Nos 21 départements d&apos;intervention
              </h2>
              <p className="text-sm sm:text-base text-[#57534E]">
                Vérifiez si votre établissement se situe dans notre secteur commercial direct,
                appuyé par notre équipe administrative d&apos;Éloyes (88).
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="dept-search" className="sr-only">
                Vérifier un département par numéro ou nom
              </label>
              <Search
                className="h-4 w-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="dept-search"
                type="search"
                value={deptSearch}
                onChange={(e) => setDeptSearch(e.target.value)}
                placeholder="Vérifier votre département (ex. 88, 67, Doubs)..."
                className="w-full rounded-full border border-[#D6CFC5] bg-[#FAF8F5] pl-10 pr-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {exactSingleMatch && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm text-emerald-950">
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>
                  Le département{' '}
                  <strong>
                    {exactSingleMatch.code} — {exactSingleMatch.name}
                  </strong>{' '}
                  ({exactSingleMatch.region}) fait partie de notre secteur commercial direct.
                </span>
              </div>
              <Link
                to="/devis"
                className="rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
              >
                Demander un devis
              </Link>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const count =
                region === 'Toutes'
                  ? COVERED_DEPARTMENTS.length
                  : COVERED_DEPARTMENTS.filter((d) => d.region === region).length;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    selectedRegion === region
                      ? 'bg-[#E85D04] text-white'
                      : 'bg-[#F4F1EC] text-[#1C1917] hover:bg-[#E7E1D8]'
                  }`}
                >
                  {region} ({count})
                </button>
              );
            })}
          </div>

          {filteredDepartments.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E1D8] bg-[#FAF8F5] p-6 text-sm text-[#57534E]">
              Aucun département trouvé pour cette recherche. Hors secteur direct, contactez-nous au{' '}
              <a href={COMPANY_INFO.phoneHref} className="font-bold text-[#E85D04] underline">
                {COMPANY_INFO.phone}
              </a>{' '}
              pour étudier votre demande.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {filteredDepartments.map((dept) => (
                <div
                  key={dept.code}
                  className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                    dept.headquarters
                      ? 'bg-[#FFF3EB] border-[#E85D04]'
                      : 'bg-[#FAF8F5] border-[#E7E1D8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-bold text-[#E85D04]">
                        {dept.code}
                      </span>
                      <span className="font-bold text-sm text-[#1C1917]">{dept.name}</span>
                    </div>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {dept.headquarters ? 'Siège social · Éloyes' : dept.region}
                    </p>
                  </div>
                  <MapPin
                    className={`h-4 w-4 shrink-0 ${
                      dept.headquarters ? 'text-[#E85D04]' : 'text-[#A8A29E]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E1D8]">
            <p className="text-sm text-[#57534E]">
              Besoin d&apos;une visite commerciale ou d&apos;un renseignement sur votre tournée de
              livraison ?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/devis"
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00]"
              >
                <span>Demander un devis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] px-5 py-2.5 text-sm font-bold text-[#1C1917] hover:border-[#E85D04]"
              >
                <Phone className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
