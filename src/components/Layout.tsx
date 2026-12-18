import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ClipboardList,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useQuoteSelection } from '../context/QuoteContext';
import { COMPANY_INFO, searchCatalogue } from '../data/catalogue';
import { QuoteDrawer } from './QuoteDrawer';
import { Link, useRouter } from './RouterLink';

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

const NAV_ITEMS = [
  { label: 'Accueil', to: '/' },
  { label: "L'entreprise", to: '/entreprise' },
  { label: 'Nos produits', to: '/produits' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, navigate } = useRouter();
  const { items, openDrawer, addProduct } = useQuoteSelection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchFocused(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const quickHits = useMemo(() => {
    if (!searchFocused || headerSearch.trim().length < 2) return [];
    return searchCatalogue(headerSearch, 6);
  }, [headerSearch, searchFocused]);

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerSearch.trim();
    setSearchFocused(false);
    if (!q) {
      navigate('/produits');
      return;
    }
    navigate(`/produits?q=${encodeURIComponent(q)}`);
    setMobileMenuOpen(false);
  };

  const isNavActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EC] text-[#1C1917]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#E85D04] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Aller au contenu principal
      </a>

      {/* Top utility bar */}
      <div className="bg-[#1C1917] text-[#E7E1D8] text-xs border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#E85D04]" aria-hidden="true" />
              <span className="font-bold tabular-nums">{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#E85D04]" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#D6D3D1]">
              <MapPin className="h-3.5 w-3.5 text-[#E85D04]" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-[#A8A29E]">
              Fournisseur pour les métiers de bouche depuis 2012
            </span>
            <div className="flex items-center gap-2">
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Page LinkedIn Eloydis"
                className="p-1 text-[#D6D3D1] hover:text-[#E85D04] transition-colors"
              >
                <LinkedInIcon />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Page Facebook Eloydis"
                className="p-1 text-[#D6D3D1] hover:text-[#E85D04] transition-colors"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E1D8] shadow-[0_1px_16px_rgba(28,25,23,0.05)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0 flex items-center" aria-label="Accueil Eloydis">
            <img
              src="/assets/aistudio/image_7722da52.png"
              alt="Logo Eloydis"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-bold tracking-wide whitespace-nowrap transition-colors ${
                    active ? 'text-[#E85D04]' : 'text-[#1C1917] hover:text-[#E85D04]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E85D04] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 flex-1 max-w-md justify-end">
            <div ref={searchBoxRef} className="relative flex-1 max-w-xs">
              <form onSubmit={handleHeaderSearch} className="relative" role="search">
                <label htmlFor="header-catalog-search" className="sr-only">
                  Rechercher dans le catalogue
                </label>
                <input
                  id="header-catalog-search"
                  type="search"
                  value={headerSearch}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setHeaderSearch(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Référence ou produit..."
                  className="w-full rounded-full border border-[#D6CFC5] bg-[#FAF8F5] pl-3.5 pr-9 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#E85D04] focus:bg-white focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Lancer la recherche dans le catalogue"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-[#57534E] hover:text-[#E85D04] transition-colors cursor-pointer"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {searchFocused && headerSearch.trim().length >= 2 && (
                <div className="absolute right-0 mt-2 w-96 max-w-[90vw] rounded-2xl border border-[#E7E1D8] bg-white shadow-xl overflow-hidden z-50">
                  {quickHits.length === 0 ? (
                    <div className="p-4 text-xs text-[#57534E]">
                      Aucune référence directe trouvée. Appuyez sur Entrée pour rechercher sur tout
                      le catalogue.
                    </div>
                  ) : (
                    <>
                      <div className="px-4 py-2.5 bg-[#FAF8F5] border-b border-[#E7E1D8] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
                        <span>Accès rapide catalogue</span>
                        <span>Devis sur demande</span>
                      </div>
                      <ul className="divide-y divide-[#F4F1EC] max-h-80 overflow-y-auto">
                        {quickHits.map((hit, idx) => (
                          <li
                            key={`hdr-hit::${hit.subcategory.id}::${idx}`}
                            className="px-4 py-2.5 hover:bg-[#FAF8F5] flex items-center justify-between gap-3"
                          >
                            <Link
                              to={`/produits/${hit.category.id}?q=${encodeURIComponent(
                                hit.product.ref || hit.product.name
                              )}`}
                              onClick={() => setSearchFocused(false)}
                              className="min-w-0 flex-1"
                            >
                              <div className="flex items-center gap-2">
                                {hit.product.ref && (
                                  <span className="font-mono text-[11px] font-bold text-[#E85D04]">
                                    {hit.product.ref}
                                  </span>
                                )}
                                <span className="text-xs font-bold text-[#1C1917] truncate">
                                  {hit.product.name}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#78716C] truncate">
                                {hit.category.name} · {hit.subcategory.name}
                              </p>
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                addProduct(hit.product, hit.category.name, hit.subcategory.name, '1')
                              }
                              aria-label={`Ajouter ${hit.product.name} au devis`}
                              className="shrink-0 rounded-full border border-[#E85D04]/30 bg-[#FFF3EB] p-1.5 text-[#C84D00] hover:bg-[#E85D04] hover:text-white transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={handleHeaderSearch}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border-t border-[#E7E1D8] text-xs font-bold text-[#E85D04] hover:bg-[#FFF3EB] flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Voir tous les résultats pour « {headerSearch.trim()} »</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {items.length > 0 ? (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>Devis ({items.length})</span>
              </button>
            ) : (
              <Link
                to="/devis"
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <span>Demander un devis</span>
              </Link>
            )}
          </div>

          {/* Mobile action controls */}
          <div className="flex lg:hidden items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Ouvrir ma sélection devis (${items.length} références)`}
                className="md:hidden inline-flex items-center gap-1.5 rounded-full bg-[#E85D04] px-3 py-2 text-xs font-bold text-white"
              >
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{items.length}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="p-2 rounded-lg border border-[#E7E1D8] text-[#1C1917] hover:bg-[#F4F1EC]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-[#E7E1D8] bg-white px-4 py-4 space-y-4"
          >
            <form onSubmit={handleHeaderSearch} className="relative" role="search">
              <label htmlFor="mobile-catalog-search" className="sr-only">
                Rechercher dans le catalogue
              </label>
              <input
                id="mobile-catalog-search"
                type="search"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="Rechercher un produit ou une référence..."
                className="w-full rounded-full border border-[#D6CFC5] bg-[#FAF8F5] pl-4 pr-10 py-2.5 text-sm"
              />
              <button
                type="submit"
                aria-label="Rechercher"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#57534E]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <nav aria-label="Navigation mobile" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-lg px-3 py-2.5 text-base font-bold ${
                      active
                        ? 'bg-[#FFF3EB] text-[#E85D04]'
                        : 'text-[#1C1917] hover:bg-[#F4F1EC]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-[#E7E1D8] flex flex-col gap-2">
              <Link
                to="/devis"
                className="w-full text-center rounded-full bg-[#E85D04] px-5 py-3 text-sm font-bold text-white"
              >
                Demander un devis{items.length > 0 ? ` (${items.length})` : ''}
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full text-center rounded-full border border-[#D6CFC5] px-5 py-2.5 text-sm font-bold text-[#1C1917]"
              >
                Appeler le {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main page content */}
      <main id="contenu-principal" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#1C1917] text-[#D6D3D1] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-block bg-white rounded-lg px-3 py-1.5">
              <img
                src="/assets/aistudio/image_7722da52.png"
                alt="Eloydis"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#A8A29E]">
              Entreprise familiale implantée à Éloyes dans les Vosges depuis 2012. Distributeur de
              boyaux, épices, marinades, emballages, coutellerie, machines et consommables pour les
              métiers de bouche, associations et particuliers.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eloydis sur LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#D6D3D1] hover:border-[#E85D04] hover:text-[#E85D04] transition-colors"
              >
                <LinkedInIcon />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eloydis sur Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#D6D3D1] hover:border-[#E85D04] hover:text-[#E85D04] transition-colors"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-serif text-base font-semibold text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#E85D04] transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/entreprise" className="hover:text-[#E85D04] transition-colors">
                  L&apos;entreprise
                </Link>
              </li>
              <li>
                <Link to="/produits" className="hover:text-[#E85D04] transition-colors">
                  Catalogue produits 2025
                </Link>
              </li>
              <li>
                <Link to="/devis" className="hover:text-[#E85D04] transition-colors">
                  Demander un devis
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E85D04] transition-colors">
                  Contact &amp; accès
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={COMPANY_INFO.catalogPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FDBA74] hover:text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Télécharger le catalogue PDF</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h2 className="font-serif text-base font-semibold text-white mb-4">
              Informations légales
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/mentions-legales" className="hover:text-[#E85D04] transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="hover:text-[#E85D04] transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link
                  to="/conditions-utilisation"
                  className="hover:text-[#E85D04] transition-colors"
                >
                  Conditions d&apos;utilisation
                </Link>
              </li>
              <li>
                <Link to="/cgv" className="hover:text-[#E85D04] transition-colors">
                  Conditions générales de vente
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h2 className="font-serif text-base font-semibold text-white mb-4">
              Nos coordonnées
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#E85D04] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="font-bold tabular-nums">{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E85D04] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E85D04] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-[#A8A29E] space-y-1">
              <p className="font-bold text-[#E7E1D8]">
                Retrait commandes (associations &amp; particuliers)
              </p>
              <p>Commande 24 h à l&apos;avance minimum</p>
              <p>Mardi : 9h–12h et 14h–18h · Vendredi : 9h–12h</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#151311]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A8A29E]">
            <p>© 2026 Eloydis. Tous droits réservés.</p>
            <p>
              Aucun prix affiché en ligne — tous nos produits sont proposés exclusivement sur devis.
            </p>
          </div>
        </div>
      </footer>

      <QuoteDrawer />
    </div>
  );
}
