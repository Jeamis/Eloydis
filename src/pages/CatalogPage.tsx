import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Download,
  FileText,
  Info,
  Phone,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, useRouter } from '../components/RouterLink';
import { useQuoteSelection } from '../context/QuoteContext';
import {
  CATALOGUE_DATA,
  CatalogCategory,
  CatalogProduct,
  CatalogSubcategory,
  COMPANY_INFO,
  formatProductSpecSummary,
  getCategoryProductCount,
  getSubcategoryNotices,
  searchCatalogue,
} from '../data/catalogue';

interface CatalogPageProps {
  categoryId?: string;
}

function AddToQuoteButton({
  product,
  categoryName,
  subcategoryName,
}: {
  product: CatalogProduct;
  categoryName: string;
  subcategoryName: string;
}) {
  const { addProduct } = useQuoteSelection();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addProduct(product, categoryName, subcategoryName, '1');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
        justAdded
          ? 'bg-emerald-700 text-white'
          : 'bg-[#FFF3EB] text-[#C84D00] border border-[#E85D04]/30 hover:bg-[#E85D04] hover:text-white'
      }`}
    >
      {justAdded ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ajouté</span>
        </>
      ) : (
        <>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ajouter au devis</span>
        </>
      )}
    </button>
  );
}

function SubcategoryBlock({
  category,
  subcategory,
}: {
  category: CatalogCategory;
  subcategory: CatalogSubcategory;
}) {
  const notices = getSubcategoryNotices(category.id, subcategory);

  const hasCalibre = subcategory.products.some((p) => p.calibre || p.code_calibre);
  const hasDimensions = subcategory.products.some((p) => p.dimensions);
  const hasVolume = subcategory.products.some((p) => p.volume);
  const hasDosage = subcategory.products.some((p) => p.dosage);
  const hasConditionnement = subcategory.products.some((p) => p.conditionnement);
  const hasCouleurOrMatiere = subcategory.products.some((p) => p.couleur || p.matiere);
  const hasRef = subcategory.products.some((p) => p.ref);

  return (
    <section
      id={subcategory.id.replace(/\//g, '-')}
      className="rounded-2xl border border-[#E7E1D8] bg-white overflow-hidden shadow-xs"
    >
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F5] border-b border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-serif text-xl font-bold text-[#1C1917]">{subcategory.name}</h3>
            {subcategory.page && (
              <span className="text-xs font-mono text-[#78716C]">p. {subcategory.page}</span>
            )}
          </div>
          {subcategory.description && (
            <p className="text-xs sm:text-sm text-[#57534E]">{subcategory.description}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {notices.isBio && (
            <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-800">
              BIO
            </span>
          )}
          {notices.surCommande && (
            <span className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1 text-amber-900">
              Sur commande
            </span>
          )}
          {category.id === 'gamme-bio' && (
            <span className="rounded-md bg-[#FFF3EB] border border-[#E85D04]/30 px-2.5 py-1 text-[#C84D00]">
              Délai 3 semaines
            </span>
          )}
          <span className="text-xs font-normal text-[#78716C] tabular-nums">
            {subcategory.products.length} référence{subcategory.products.length > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Special domain alerts */}
      {notices.requiresUti && (
        <div className="mx-5 sm:mx-6 mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold">Mention réglementaire obligatoire — Alcools dénaturés</p>
            <p>
              Fourniture sur présentation d&apos;un code UTI (à demander aux douanes de votre
              département).
            </p>
          </div>
        </div>
      )}

      {notices.isMachine && (
        <div className="mx-5 sm:mx-6 mt-4 rounded-xl border border-[#E85D04]/30 bg-[#FFF3EB] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm text-[#1C1917]">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Matériels et machines sur commande</p>
              <p className="text-[#57534E]">
                Sur commande : contactez votre commercial pour le modèle adapté à votre atelier.
              </p>
            </div>
          </div>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#C84D00]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{COMPANY_INFO.phone}</span>
          </a>
        </div>
      )}

      {notices.delaiNotice && !notices.isMachine && (
        <div className="mx-5 sm:mx-6 mt-4 rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm text-[#44403C]">
          <Info className="h-4 w-4 text-[#E85D04] shrink-0" aria-hidden="true" />
          <span>{notices.delaiNotice}</span>
        </div>
      )}

      {/* Product specifications table */}
      <div className="overflow-x-auto p-5 sm:p-6 pt-4">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E7E1D8] text-xs uppercase tracking-wider text-[#78716C]">
              {hasRef && <th className="py-2.5 pr-4 font-bold">Réf.</th>}
              <th className="py-2.5 pr-4 font-bold">Désignation</th>
              {hasCalibre && <th className="py-2.5 pr-4 font-bold">Calibre</th>}
              {hasDimensions && <th className="py-2.5 pr-4 font-bold">Dimensions</th>}
              {hasVolume && <th className="py-2.5 pr-4 font-bold">Contenance</th>}
              {hasDosage && <th className="py-2.5 pr-4 font-bold">Dosage</th>}
              {hasConditionnement && <th className="py-2.5 pr-4 font-bold">Conditionnement</th>}
              {hasCouleurOrMatiere && <th className="py-2.5 pr-4 font-bold">Matière / Coul.</th>}
              <th className="py-2.5 text-right font-bold">Devis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EC] tabular-nums">
            {subcategory.products.map((product, idx) => {
              const colorMat = [product.matiere, product.couleur].filter(Boolean).join(' · ');
              return (
                <tr key={`${subcategory.id}::${idx}`} className="hover:bg-[#FAF8F5]/80">
                  {hasRef && (
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#E85D04] whitespace-nowrap align-top">
                      {product.ref || '—'}
                    </td>
                  )}
                  <td className="py-3 pr-4 align-top">
                    <div className="font-bold text-[#1C1917]">{product.name}</div>
                    {product.details && (
                      <p className="text-xs text-[#57534E] mt-0.5">{product.details}</p>
                    )}
                    {product.notes && (
                      <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                        {product.notes}
                      </p>
                    )}
                    {product.ref_opercule && (
                      <p className="text-xs font-mono text-[#78716C] mt-0.5">
                        Opercule compatible : {product.ref_opercule}
                      </p>
                    )}
                  </td>
                  {hasCalibre && (
                    <td className="py-3 pr-4 text-xs sm:text-sm text-[#44403C] whitespace-nowrap align-top">
                      {product.calibre || product.code_calibre || '—'}
                    </td>
                  )}
                  {hasDimensions && (
                    <td className="py-3 pr-4 font-mono text-xs text-[#44403C] whitespace-nowrap align-top">
                      {product.dimensions || '—'}
                    </td>
                  )}
                  {hasVolume && (
                    <td className="py-3 pr-4 text-xs sm:text-sm text-[#44403C] whitespace-nowrap align-top">
                      {product.volume || '—'}
                    </td>
                  )}
                  {hasDosage && (
                    <td className="py-3 pr-4 font-mono text-xs text-[#44403C] whitespace-nowrap align-top">
                      {product.dosage || '—'}
                    </td>
                  )}
                  {hasConditionnement && (
                    <td className="py-3 pr-4 text-xs sm:text-sm text-[#44403C] align-top">
                      {product.conditionnement || '—'}
                    </td>
                  )}
                  {hasCouleurOrMatiere && (
                    <td className="py-3 pr-4 text-xs sm:text-sm text-[#44403C] align-top">
                      {colorMat || '—'}
                    </td>
                  )}
                  <td className="py-3 text-right align-top">
                    <AddToQuoteButton
                      product={product}
                      categoryName={category.name}
                      subcategoryName={subcategory.name}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function CatalogPage({ categoryId }: CatalogPageProps) {
  const { search, navigate } = useRouter();
  const { items, openDrawer } = useQuoteSelection();
  const urlQuery = useMemo(() => new URLSearchParams(search).get('q') || '', [search]);

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [selectedSubId, setSelectedSubId] = useState<string>('all');
  const [localSubFilter, setLocalSubFilter] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setSelectedSubId('all');
    setLocalSubFilter('');
  }, [categoryId]);

  const activeCategory = useMemo(
    () => CATALOGUE_DATA.categories.find((c) => c.id === categoryId) || null,
    [categoryId]
  );

  const searchHits = useMemo(() => {
    if (searchInput.trim().length < 2) return [];
    return searchCatalogue(searchInput, 100);
  }, [searchInput]);

  const visibleSubcategories = useMemo(() => {
    if (!activeCategory) return [];
    let list = activeCategory.subcategories;
    if (selectedSubId !== 'all') {
      list = list.filter((s) => s.id === selectedSubId);
    }
    const q = localSubFilter.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.products.some(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              (p.ref && p.ref.toLowerCase().includes(q)) ||
              (p.details && p.details.toLowerCase().includes(q))
          )
      );
    }
    return list;
  }, [activeCategory, selectedSubId, localSubFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchInput.trim();
    if (cleaned) {
      navigate(`/produits?q=${encodeURIComponent(cleaned)}`);
    } else {
      navigate('/produits');
    }
  };

  return (
    <div className="bg-[#F4F1EC] min-h-screen pb-16">
      {/* Catalog Hero Banner */}
      <section className="bg-[#1C1917] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
                Catalogue professionnel 2025 · Tarification sur devis
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                {activeCategory ? activeCategory.name : 'Nos produits'}
              </h1>
              <p className="text-[#D6D3D1] text-sm sm:text-base leading-relaxed">
                {activeCategory
                  ? `${activeCategory.description} (Pages ${activeCategory.pages} du catalogue papier).`
                  : `${CATALOGUE_DATA.meta.categories} gammes complètes pour les métiers de bouche — boyaux, épices, emballages, coutellerie, hygiène et matériels.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <Download className="h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
                <span>Catalogue PDF (146 p.)</span>
              </a>
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Ma sélection devis ({items.length})</span>
              </button>
            </div>
          </div>

          {/* Global search bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl relative" role="search">
            <label htmlFor="catalog-instant-search" className="sr-only">
              Rechercher une référence, une désignation ou un calibre dans les 1 848 lignes
            </label>
            <Search
              className="h-5 w-5 text-[#78716C] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="catalog-instant-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Rechercher par référence (ex. MELOSSEL-02, SSV-2030, GIE2505-15N) ou mot-clé..."
              className="w-full rounded-full bg-white text-[#1C1917] placeholder:text-[#78716C] pl-12 pr-28 py-3.5 text-sm sm:text-base shadow-md focus:outline-none focus:ring-2 focus:ring-[#E85D04]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  if (urlQuery) navigate('/produits');
                }}
                aria-label="Effacer la recherche"
                className="absolute right-24 top-1/2 -translate-y-1/2 p-1.5 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#E85D04] px-4 py-2 text-xs font-bold text-white hover:bg-[#C84D00] cursor-pointer"
            >
              Chercher
            </button>
          </form>

          <p className="text-xs text-[#A8A29E]">
            Les photos ne sont pas contractuelles. Aucun prix n&apos;est affiché : chaque demande
            fait l&apos;objet d&apos;un devis gratuit sous 24 h ouvrées.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {searchInput.trim().length >= 2 ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E1D8] pb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                  Résultats pour « {searchInput.trim()} »
                </h2>
                <p className="text-sm text-[#57534E]">
                  {searchHits.length} correspondance{searchHits.length > 1 ? 's' : ''} trouvée
                  {searchHits.length === 100 ? ' (affichage limité aux 100 premières)' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  navigate(categoryId ? `/produits/${categoryId}` : '/produits');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] bg-white px-4 py-2 text-xs font-bold text-[#1C1917] hover:border-[#E85D04] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Revenir aux catégories</span>
              </button>
            </div>

            {searchHits.length === 0 ? (
              <div className="rounded-2xl border border-[#E7E1D8] bg-white p-10 text-center space-y-4">
                <p className="font-serif text-xl font-bold text-[#1C1917]">
                  Aucune référence ne correspond à votre recherche
                </p>
                <p className="text-sm text-[#57534E] max-w-lg mx-auto">
                  Essayez un terme plus court (ex. « merguez », « Nalos », « sous vide », «
                  Giesser ») ou décrivez directement votre besoin dans une demande de devis.
                </p>
                <Link
                  to="/devis"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00]"
                >
                  Faire une demande spécifique
                </Link>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E7E1D8] bg-white overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#FAF8F5] border-b border-[#E7E1D8] text-xs uppercase tracking-wider text-[#78716C]">
                        <th className="py-3 px-4 font-bold">Réf.</th>
                        <th className="py-3 px-4 font-bold">Produit &amp; caractéristiques</th>
                        <th className="py-3 px-4 font-bold">Catégorie</th>
                        <th className="py-3 px-4 text-right font-bold">Devis</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4F1EC] tabular-nums">
                      {searchHits.map((hit, idx) => {
                        const summary = formatProductSpecSummary(hit.product);
                        return (
                          <tr
                            key={`hit::${hit.subcategory.id}::${idx}`}
                            className="hover:bg-[#FAF8F5]/80"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#E85D04] whitespace-nowrap align-top">
                              {hit.product.ref || '—'}
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="font-bold text-[#1C1917]">{hit.product.name}</div>
                              {summary && (
                                <p className="text-xs text-[#57534E] mt-0.5">{summary}</p>
                              )}
                              {hit.product.notes && (
                                <p className="text-xs text-[#78716C] mt-0.5">{hit.product.notes}</p>
                              )}
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs">
                              <Link
                                to={`/produits/${hit.category.id}`}
                                onClick={() => setSearchInput('')}
                                className="font-bold text-[#1C1917] hover:text-[#E85D04]"
                              >
                                {hit.category.name}
                              </Link>
                              <p className="text-[#78716C]">{hit.subcategory.name}</p>
                            </td>
                            <td className="py-3.5 px-4 text-right align-top">
                              <AddToQuoteButton
                                product={hit.product}
                                categoryName={hit.category.name}
                                subcategoryName={hit.subcategory.name}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Mobile category switcher */}
            <div className="lg:hidden flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFC5] bg-white px-4 py-2 text-sm font-bold text-[#1C1917]"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                <span>Toutes les catégories ({CATALOGUE_DATA.categories.length})</span>
              </button>
              {activeCategory && (
                <Link to="/produits" className="text-xs font-bold text-[#E85D04] hover:underline">
                  Vue d&apos;ensemble
                </Link>
              )}
            </div>

            {/* Category sidebar */}
            <aside
              className={`lg:col-span-3 lg:sticky lg:top-24 rounded-2xl border border-[#E7E1D8] bg-white p-4 space-y-2 ${
                mobileFiltersOpen ? 'block' : 'hidden lg:block'
              }`}
              aria-label="Catégories du catalogue"
            >
              <div className="px-2 pb-2 border-b border-[#F4F1EC] flex items-center justify-between">
                <h2 className="font-serif text-base font-bold text-[#1C1917]">
                  Catégories (2025)
                </h2>
                <Link to="/produits" className="text-xs font-bold text-[#E85D04] hover:underline">
                  Tout voir
                </Link>
              </div>
              <nav className="max-h-[70vh] overflow-y-auto space-y-1 pr-1">
                {CATALOGUE_DATA.categories.map((cat) => {
                  const isActive = cat.id === activeCategory?.id;
                  const total = getCategoryProductCount(cat);
                  return (
                    <Link
                      key={cat.id}
                      to={`/produits/${cat.id}`}
                      onClick={() => setMobileFiltersOpen(false)}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors ${
                        isActive
                          ? 'bg-[#E85D04] text-white font-bold'
                          : 'text-[#44403C] hover:bg-[#F4F1EC] hover:text-[#1C1917]'
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span
                        className={`text-[11px] font-mono tabular-nums shrink-0 ${
                          isActive ? 'text-white/90' : 'text-[#78716C]'
                        }`}
                      >
                        {total}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </aside>

            {/* Right pane */}
            <div className="lg:col-span-9 space-y-6">
              {!activeCategory ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                      Les {CATALOGUE_DATA.categories.length} catégories du catalogue
                    </h2>
                    <span className="text-xs font-mono text-[#57534E]">
                      {CATALOGUE_DATA.meta.sous_categories} sous-catégories ·{' '}
                      {CATALOGUE_DATA.meta.lignes_produits} références
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {CATALOGUE_DATA.categories.map((cat) => {
                      const total = getCategoryProductCount(cat);
                      const isSpecialBio = cat.id === 'gamme-bio' || cat.id === 'emb-bio';
                      const isSpecialOrder =
                        cat.id === 'gamme-fraiche' ||
                        cat.id === 'gamme-bio' ||
                        cat.id === 'machines';
                      const subPreview = cat.subcategories
                        .slice(0, 3)
                        .map((s) => s.name)
                        .join(' · ');

                      return (
                        <Link
                          key={cat.id}
                          to={`/produits/${cat.id}`}
                          className="group relative rounded-2xl border border-[#E7E1D8] bg-white p-6 hover:border-[#E85D04] hover:shadow-md transition-all flex flex-col justify-between gap-4 overflow-hidden"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs text-[#78716C]">
                              <span className="font-mono">Pages {cat.pages}</span>
                              <div className="flex items-center gap-2">
                                {isSpecialBio && (
                                  <span className="font-bold text-emerald-700">BIO</span>
                                )}
                                {isSpecialOrder && (
                                  <span className="font-bold text-[#C84D00]">Sur commande</span>
                                )}
                              </div>
                            </div>
                            <h3 className="font-serif text-xl font-bold text-[#1C1917] group-hover:text-[#E85D04] transition-colors">
                              {cat.name}
                            </h3>
                            <p className="text-sm text-[#57534E] leading-relaxed">
                              {cat.description}
                            </p>
                            {subPreview && (
                              <p className="text-xs text-[#78716C] pt-1 line-clamp-2">
                                {subPreview}
                                {cat.subcategories.length > 3 ? '…' : ''}
                              </p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-[#F4F1EC] flex items-center justify-between text-xs">
                            <span className="text-[#78716C] tabular-nums">
                              {cat.subcategories.length} sous-catégorie
                              {cat.subcategories.length > 1 ? 's' : ''} · {total} réf.
                            </span>
                            <span className="font-bold text-[#E85D04]">Explorer →</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  {/* Breadcrumb + In-category search + Subcategory filter pills */}
                  <div className="rounded-2xl border border-[#E7E1D8] bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <nav
                        aria-label="Fil d'Ariane"
                        className="text-xs text-[#57534E] flex items-center gap-2"
                      >
                        <Link to="/produits" className="hover:text-[#E85D04] font-bold">
                          Nos produits
                        </Link>
                        <span>/</span>
                        <span className="text-[#1C1917] font-bold">{activeCategory.name}</span>
                      </nav>
                      <span className="text-xs font-mono text-[#78716C]">
                        Catalogue p. {activeCategory.pages} ·{' '}
                        {getCategoryProductCount(activeCategory)} références
                      </span>
                    </div>

                    {activeCategory.subcategories.length > 3 && (
                      <div className="relative">
                        <Search
                          className="h-4 w-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={localSubFilter}
                          onChange={(e) => setLocalSubFilter(e.target.value)}
                          placeholder={`Filtrer dans ${activeCategory.name} (référence, mot-clé, sous-catégorie)...`}
                          className="w-full rounded-full border border-[#D6CFC5] bg-[#FAF8F5] pl-10 pr-4 py-2 text-xs sm:text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                        />
                      </div>
                    )}

                    {activeCategory.subcategories.length > 1 && (
                      <div className="space-y-2">
                        <label
                          htmlFor="subcat-select"
                          className="block text-xs font-bold uppercase tracking-wider text-[#57534E]"
                        >
                          Sous-catégories ({activeCategory.subcategories.length})
                        </label>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedSubId('all')}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                              selectedSubId === 'all'
                                ? 'bg-[#1C1917] text-white'
                                : 'bg-[#F4F1EC] text-[#1C1917] hover:bg-[#E7E1D8]'
                            }`}
                          >
                            Toutes ({activeCategory.subcategories.length})
                          </button>
                          {activeCategory.subcategories.slice(0, 12).map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setSelectedSubId(sub.id)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                selectedSubId === sub.id
                                  ? 'bg-[#E85D04] text-white'
                                  : 'bg-[#F4F1EC] text-[#1C1917] hover:bg-[#E7E1D8]'
                              }`}
                            >
                              {sub.name}
                            </button>
                          ))}
                          {activeCategory.subcategories.length > 12 && (
                            <select
                              id="subcat-select"
                              aria-label="Choisir une sous-catégorie"
                              value={selectedSubId}
                              onChange={(e) => setSelectedSubId(e.target.value)}
                              className="rounded-full border border-[#D6CFC5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1C1917] focus:border-[#E85D04] focus:outline-none"
                            >
                              <option value="all">
                                Autres sous-catégories ({activeCategory.subcategories.length})...
                              </option>
                              {activeCategory.subcategories.map((sub) => (
                                <option key={sub.id} value={sub.id}>
                                  {sub.name} (p. {sub.page})
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {visibleSubcategories.length === 0 ? (
                    <div className="rounded-2xl border border-[#E7E1D8] bg-white p-8 text-center text-sm text-[#57534E]">
                      Aucun produit ne correspond au filtre dans cette catégorie.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setLocalSubFilter('');
                          setSelectedSubId('all');
                        }}
                        className="font-bold text-[#E85D04] underline cursor-pointer"
                      >
                        Réinitialiser
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {visibleSubcategories.map((sub) => (
                        <SubcategoryBlock
                          key={sub.id}
                          category={activeCategory}
                          subcategory={sub}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Floating sticky quote selection bar */}
      {items.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl">
          <div className="rounded-2xl bg-[#1C1917] text-white px-5 py-3.5 shadow-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#E85D04] flex items-center justify-center shrink-0">
                <ClipboardList className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold">
                  {items.length} référence{items.length > 1 ? 's' : ''} dans votre devis
                </p>
                <p className="text-xs text-[#A8A29E]">Réponse chiffrée sous 24 h ouvrées</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openDrawer}
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
              >
                Aperçu
              </button>
              <Link
                to="/devis"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D04] px-4 py-2 text-xs font-bold text-white hover:bg-[#C84D00]"
              >
                <span>Finaliser le devis</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
