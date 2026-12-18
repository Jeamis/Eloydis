import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { Link, RouterProvider, useRouter } from './components/RouterLink';
import { QuoteProvider } from './context/QuoteContext';
import { CATALOGUE_DATA } from './data/catalogue';
import { CatalogPage } from './pages/CatalogPage';
import { CompanyPage } from './pages/CompanyPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPages';
import { QuotePage } from './pages/QuotePage';

function PageContent() {
  const { pathname } = useRouter();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    let title = 'Eloydis — Fournisseur pour les métiers de bouche dans les Vosges';
    let desc =
      'Distributeur familial à Éloyes (Vosges) depuis 2012 : boyaux, épices, emballages, couteaux, machines et consommables pour bouchers, charcutiers et traiteurs.';

    if (cleanPath === '/entreprise') {
      title = "L'entreprise — Eloydis | Éloyes (Vosges) depuis 2012";
      desc =
        "Découvrez l'histoire familiale d'Eloydis depuis 2012 à Éloyes (88), nos valeurs et nos 21 départements couverts par nos commerciaux.";
    } else if (cleanPath === '/produits') {
      title = 'Catalogue produits 2025 — Eloydis | Boyaux, épices, emballages & matériel';
      desc =
        'Parcourez les 24 gammes du catalogue Eloydis 2025 : boyaux, épices, marinades, emballages, sous-vide, coutellerie et matériel sur devis.';
    } else if (cleanPath.startsWith('/produits/')) {
      const catId = decodeURIComponent(cleanPath.slice('/produits/'.length).split('/')[0]);
      const cat = CATALOGUE_DATA.categories.find((c) => c.id === catId);
      if (cat) {
        title = `${cat.name} — Catalogue Eloydis 2025`;
        desc = `${cat.name} : ${cat.description}. Demandez votre devis personnalisé auprès d'Eloydis.`;
      }
    } else if (cleanPath === '/devis') {
      title = 'Demander un devis — Eloydis';
      desc =
        'Transmettez votre liste de références Eloydis ou votre besoin spécifique pour recevoir un devis personnalisé sous 24 h ouvrées.';
    } else if (cleanPath === '/contact') {
      title = 'Contact & accès — Eloydis | 3bis ZI de la Plaine, 88510 Éloyes';
      desc =
        'Contactez Eloydis au 09 86 17 83 44 ou à contact@eloydis.fr. Retrait des commandes à Éloyes (Vosges).';
    } else if (cleanPath === '/mentions-legales') {
      title = 'Mentions légales — Eloydis';
    } else if (cleanPath === '/confidentialite') {
      title = 'Politique de confidentialité — Eloydis';
    } else if (cleanPath === '/conditions-utilisation') {
      title = "Conditions d'utilisation — Eloydis";
    } else if (cleanPath === '/cgv') {
      title = 'Conditions générales de vente — Eloydis';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [cleanPath]);

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/entreprise') return <CompanyPage />;
  if (cleanPath === '/produits') return <CatalogPage />;
  if (cleanPath.startsWith('/produits/')) {
    const categoryId = decodeURIComponent(cleanPath.slice('/produits/'.length).split('/')[0]);
    return <CatalogPage categoryId={categoryId} />;
  }
  if (cleanPath === '/devis') return <QuotePage />;
  if (cleanPath === '/contact') return <ContactPage />;
  if (cleanPath === '/mentions-legales') return <LegalPage type="mentions-legales" />;
  if (cleanPath === '/confidentialite') return <LegalPage type="confidentialite" />;
  if (cleanPath === '/conditions-utilisation')
    return <LegalPage type="conditions-utilisation" />;
  if (cleanPath === '/cgv') return <LegalPage type="cgv" />;

  return (
    <div className="bg-[#F4F1EC] py-24 px-4 text-center space-y-5">
      <p className="font-mono text-sm font-bold text-[#E85D04]">Erreur 404</p>
      <h1 className="font-serif text-4xl font-bold text-[#1C1917]">Page introuvable</h1>
      <p className="text-sm text-[#57534E] max-w-md mx-auto">
        La page demandée n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil ou
        explorez notre catalogue produits 2025.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-full bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00]"
        >
          Accueil
        </Link>
        <Link
          to="/produits"
          className="rounded-full border border-[#D6CFC5] bg-white px-6 py-2.5 text-sm font-bold text-[#1C1917] hover:border-[#E85D04]"
        >
          Nos produits
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <QuoteProvider>
        <Layout>
          <PageContent />
        </Layout>
      </QuoteProvider>
    </RouterProvider>
  );
}
