import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Handshake,
  HeartHandshake,
  MapPin,
  Phone,
  Truck,
} from 'lucide-react';
import { Link } from '../components/RouterLink';
import {
  CATALOGUE_DATA,
  COMPANY_INFO,
  COVERED_DEPARTMENTS,
  SHOWCASE_UNIVERSES,
} from '../data/catalogue';

const COMMITMENTS = [
  {
    num: '01',
    title: 'Qualité',
    description:
      'Sélection rigoureuse de boyaux naturels et artificiels, épices, marinades, emballages et coutellerie auprès de fabricants reconnus.',
    icon: Award,
  },
  {
    num: '02',
    title: 'Service',
    description:
      'Devis personnalisés sous 24 h ouvrées, préparation soignée des commandes et accompagnement sur les gammes techniques et machines.',
    icon: Handshake,
  },
  {
    num: '03',
    title: 'Proximité',
    description:
      'Une équipe administrative basée à Éloyes dans les Vosges et des commerciaux présents sur 21 départements de l’Est de la France.',
    icon: Truck,
  },
  {
    num: '04',
    title: 'Confiance',
    description:
      'Une entreprise familiale indépendante fondée en 2012, attentive à la régularité de vos approvisionnements tout au long de l’année.',
    icon: HeartHandshake,
  },
];

const CATALOG_BRANDS = [
  'Giesser',
  'Victorinox',
  'Fischer',
  'Swibo',
  'Nalos',
  'Alphacel',
  'Manupack',
  'Pol Tech',
];

const QUICK_ACCESS = [
  {
    title: 'Boucherie : boyaux, épices & marinades',
    meta: 'Pages 3–31 · 58 sous-catégories',
    to: '/produits/boucherie',
  },
  {
    title: 'Emballages, barquettes & sous-vide',
    meta: 'Pages 37–104 · Froid, chaud, alu, biosourcé',
    to: '/produits/emb-chaud',
  },
  {
    title: 'Coutellerie, machines & hygiène',
    meta: 'Pages 105–145 · Giesser, Victorinox, équipement',
    to: '/produits/couteaux',
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="relative overflow-hidden bg-[#1C1917] text-white">
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/hero_eloydis_atelier_clean_1797592207358.jpg"
            alt="Plan de travail de préparation artisanal : épices, ficelle alimentaire, papier boucherie et couteaux professionnels"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(24, 21, 19, 0.95) 0%, rgba(28, 25, 23, 0.80) 52%, rgba(28, 25, 23, 0.56) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FDBA74]">
                Éloyes (Vosges) · Entreprise familiale depuis 2012
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] text-white">
                Votre partenaire de confiance pour les métiers de bouche
              </h1>
              <p className="text-base sm:text-lg text-[#E7E1D8] leading-relaxed max-w-2xl">
                Boyaux, épices, emballages, matériel : tout pour les bouchers, charcutiers et
                traiteurs, depuis 2012 dans les Vosges.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/produits"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#C84D00] transition-colors shadow-lg shadow-[#E85D04]/25"
                >
                  <span>Découvrir nos produits</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/devis"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
                >
                  <span>Demander un devis</span>
                </Link>
              </div>
            </div>

            {/* Editorial Catalog Quick-Access Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#1C1917]/80 backdrop-blur-md p-6 sm:p-7 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
                      Catalogue 2025
                    </p>
                    <h2 className="font-serif text-xl font-bold text-white mt-0.5">
                      Accès direct aux gammes
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#D6D3D1]">146 pages</span>
                </div>

                <div className="divide-y divide-white/10">
                  {QUICK_ACCESS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group py-3.5 flex items-center justify-between gap-3 first:pt-1 last:pb-1"
                    >
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-[#FDBA74] transition-colors">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#A8A29E] mt-0.5">{item.meta}</p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#A8A29E] group-hover:text-[#E85D04] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
                  <a
                    href={COMPANY_INFO.catalogPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#FDBA74] hover:text-white transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Télécharger le catalogue PDF</span>
                  </a>
                  <span className="text-[11px] text-[#A8A29E]">Tarifs sur devis</span>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Verified company highlights bar */}
        <div className="relative border-t border-white/10 bg-[#151311]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">Fondée en 2012</p>
                <p className="text-[#A8A29E] text-xs mt-0.5">Entreprise familiale à Éloyes (88)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">
                  {COVERED_DEPARTMENTS.length} départements couverts
                </p>
                <p className="text-[#A8A29E] text-xs mt-0.5">
                  Équipe commerciale Grand-Est &amp; régions voisines
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">
                  {CATALOGUE_DATA.meta.categories} catégories au catalogue
                </p>
                <p className="text-[#A8A29E] text-xs mt-0.5">
                  Gamme étendue de consommables &amp; matériels
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">Tarification 100 % sur devis</p>
                <p className="text-[#A8A29E] text-xs mt-0.5">
                  Professionnels, associations &amp; particuliers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Partner Brands Strip */}
      <section className="bg-white border-b border-[#E7E1D8] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#78716C] shrink-0">
            Marques &amp; gammes distribuées
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-7 gap-y-2">
            {CATALOG_BRANDS.map((brand) => (
              <span
                key={brand}
                className="font-serif text-sm sm:text-base font-semibold tracking-wide text-[#44403C]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 01 — About family business section */}
      <section className="py-16 sm:py-24 bg-[#F4F1EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                01 · À propos d&apos;Eloydis
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] leading-tight">
                Une entreprise familiale à votre service
              </h2>
            </div>

            <div className="space-y-4 text-[#44403C] text-base leading-relaxed">
              <p>
                Fondée en 2012 à Éloyes dans les Vosges, Eloydis accompagne au quotidien les
                bouchers, charcutiers, traiteurs, restaurateurs et boulangers-pâtissiers dans le
                choix de leurs fournitures professionnelles.
              </p>
              <p>
                Notre catalogue réunit tout ce qui est indispensable au laboratoire, à la vitrine et
                à la vente à emporter : boyaux naturels et artificiels, épices, marinades,
                emballages, sacs sous vide, papier boucherie, coutellerie, hygiène et machines sur
                commande.
              </p>
              <div className="border-y border-[#D6CFC5] py-4 text-sm text-[#1C1917]">
                <p className="font-bold">
                  Fournisseur dédié aux consommables, assaisonnements et équipements : Eloydis ne
                  commercialise pas de viande.
                </p>
                <p className="text-[#57534E] mt-1">
                  Nous accueillons également les associations et les particuliers sur commande
                  préalable (retrait à Éloyes le mardi et le vendredi).
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap gap-4">
              <Link
                to="/entreprise"
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-6 py-3 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors"
              >
                <span>Découvrir l&apos;entreprise</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] bg-white px-6 py-3 text-sm font-bold text-[#1C1917] hover:border-[#E85D04] transition-colors"
              >
                <span>Nous contacter</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E7E1D8] bg-white shadow-sm">
              <img
                src="/src/assets/images/about_vosges_entrepot_1797592191638.jpg"
                alt="Entrepôt logistique Eloydis dans les Vosges : rayonnages d'épices, seaux et emballages alimentaires"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E1D8] bg-white text-sm">
                <span className="inline-flex items-center gap-2 font-bold text-[#1C1917]">
                  <MapPin className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                  {COMPANY_INFO.address}
                </span>
                <span className="text-xs font-mono text-[#78716C]">Siège &amp; dépôt · 88510</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Four commitments */}
      <section className="py-16 sm:py-22 bg-white border-y border-[#E7E1D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                02 · Nos engagements
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
                Les valeurs qui guident notre travail au quotidien
              </h2>
            </div>
            <p className="text-[#57534E] text-sm sm:text-base max-w-md">
              Une relation directe, réactive et adaptée aux exigences des ateliers artisanaux.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E7E1D8] bg-[#FAF8F5] p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#E85D04]/40 hover:bg-white transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-11 w-11 rounded-xl bg-[#FFF3EB] border border-[#E85D04]/20 flex items-center justify-center text-[#E85D04]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#A8A29E]">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1C1917]">{item.title}</h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — Product Universes */}
      <section className="py-16 sm:py-24 bg-[#F4F1EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                03 · Catalogue 2025 · 146 pages
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
                L&apos;étendue de nos gammes pour votre métier
              </h2>
              <p className="text-[#57534E] text-base">
                Des ingrédients de charcuterie aux emballages traiteur, jusqu&apos;à la coutellerie
                et aux équipements de laboratoire. Tous nos produits sont chiffrés sur devis.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] bg-white px-5 py-2.5 text-sm font-bold text-[#1C1917] hover:border-[#E85D04] transition-colors"
              >
                <Download className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                <span>Télécharger le catalogue (PDF)</span>
              </a>
              <Link
                to="/produits"
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors"
              >
                <span>Tout le catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWCASE_UNIVERSES.map((universe) => (
              <Link
                key={universe.id}
                to={`/produits/${universe.primaryCategoryId}`}
                className="group rounded-2xl border border-[#E7E1D8] bg-white overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 hover:border-[#E85D04]/40 transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DA]">
                  {universe.image && (
                    <img
                      src={universe.image}
                      alt={universe.title}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(28, 25, 23, 0.55) 0%, transparent 100%)',
                    }}
                  />
                  <span className="absolute bottom-3 left-4 font-mono text-[11px] font-semibold tracking-wide text-white/95">
                    Catalogue {universe.pages}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-[#1C1917] group-hover:text-[#E85D04] transition-colors">
                      {universe.title}
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">{universe.subtitle}</p>
                  </div>

                  <div className="pt-3 border-t border-[#F4F1EC] flex items-center justify-between text-xs font-bold text-[#E85D04]">
                    <span>Consulter la gamme</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Regional coverage banner */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E7E1D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E7E1D8] bg-[#FAF8F5] p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                04 · Force de vente régionale
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                Une équipe commerciale de terrain sur 21 départements
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Depuis notre siège d&apos;Éloyes (88), nos conseillers commerciaux sillonnent le
                Grand-Est, la Bourgogne-Franche-Comté ainsi que l&apos;Ain, l&apos;Aisne et le
                Rhône pour vous conseiller sur vos préparations, calibrages, emballages et matériels.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/entreprise#territoire"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-sm font-bold text-white hover:bg-[#34302C] transition-colors"
                >
                  <span>Voir les 21 départements couverts</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/devis"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] bg-white px-5 py-3 text-sm font-bold text-[#1C1917] hover:border-[#E85D04] transition-colors"
                >
                  <FileText className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                  <span>Préparer un devis</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 sm:grid-cols-4 gap-2 text-center">
              {COVERED_DEPARTMENTS.map((dept) => (
                <div
                  key={dept.code}
                  className={`rounded-xl border px-2 py-2.5 text-xs ${
                    dept.headquarters
                      ? 'bg-[#E85D04] border-[#E85D04] text-white font-bold shadow-xs'
                      : 'bg-white border-[#E7E1D8] text-[#1C1917]'
                  }`}
                >
                  <span className="font-mono font-bold block">{dept.code}</span>
                  <span className="text-[11px] opacity-85 truncate block">{dept.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Final CTA */}
      <section className="bg-[#1C1917] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FDBA74]">
            Devis personnalisé sous 24 h ouvrées
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Prêt à travailler ensemble ?
          </h2>
          <p className="text-[#D6D3D1] text-base sm:text-lg max-w-2xl mx-auto">
            Préparez votre liste de références depuis notre catalogue ou échangez directement avec
            notre équipe à Éloyes pour recevoir un chiffrage adapté à vos volumes.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/devis"
              className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#C84D00] transition-colors"
            >
              <span>Demander un devis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
