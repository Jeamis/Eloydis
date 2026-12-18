import rawCatalogue from './catalogue.json';

export interface CatalogProduct {
  ref?: string;
  name: string;
  conditionnement?: string;
  dosage?: string;
  volume?: string;
  dimensions?: string;
  calibre?: string;
  code_calibre?: string;
  couleur?: string;
  details?: string;
  notes?: string;
  ref_opercule?: string;
  matiere?: string;
}

export interface CatalogSubcategory {
  id: string;
  name: string;
  page?: number;
  description?: string;
  a_verifier?: boolean;
  products: CatalogProduct[];
  product_count: number;
}

export interface CatalogCategory {
  id: string;
  name: string;
  pages: string;
  description: string;
  subcategories: CatalogSubcategory[];
}

export interface CatalogMeta {
  source: string;
  societe: string;
  adresse: string;
  telephone: string;
  email: string;
  note: string;
  categories: number;
  sous_categories: number;
  lignes_produits: number;
}

export interface CatalogData {
  meta: CatalogMeta;
  categories: CatalogCategory[];
}

export const CATALOGUE_DATA = rawCatalogue as CatalogData;

export const COMPANY_INFO = {
  name: 'Eloydis',
  legalName: 'SARL Eloydis',
  founded: 2012,
  address: '3bis ZI de la Plaine, 88510 Éloyes',
  phone: '09 86 17 83 44',
  phoneHref: 'tel:+33986178344',
  email: 'contact@eloydis.fr',
  emailHref: 'mailto:contact@eloydis.fr',
  catalogPdfUrl: 'https://www.eloydis.fr/catalogue.pdf',
  linkedinUrl: 'https://www.linkedin.com/company/sarl-eloydis/',
  facebookUrl: 'https://www.facebook.com/share/1FX5y6kpEy/?mibextid=wwXIfr',
  pickupSchedule: {
    notice: 'Commande minimum 24 h à l’avance — Pour les associations et particuliers.',
    slots: [
      { day: 'Mardi', hours: '9h – 12h et 14h – 18h' },
      { day: 'Vendredi', hours: '9h – 12h' },
    ],
  },
} as const;

export interface DepartmentCoverage {
  code: string;
  name: string;
  region: 'Grand Est' | 'Bourgogne-Franche-Comté' | 'Auvergne-Rhône-Alpes' | 'Hauts-de-France';
  headquarters?: boolean;
}

export const COVERED_DEPARTMENTS: DepartmentCoverage[] = [
  { code: '88', name: 'Vosges', region: 'Grand Est', headquarters: true },
  { code: '54', name: 'Meurthe-et-Moselle', region: 'Grand Est' },
  { code: '55', name: 'Meuse', region: 'Grand Est' },
  { code: '57', name: 'Moselle', region: 'Grand Est' },
  { code: '67', name: 'Bas-Rhin', region: 'Grand Est' },
  { code: '68', name: 'Haut-Rhin', region: 'Grand Est' },
  { code: '08', name: 'Ardennes', region: 'Grand Est' },
  { code: '10', name: 'Aube', region: 'Grand Est' },
  { code: '51', name: 'Marne', region: 'Grand Est' },
  { code: '52', name: 'Haute-Marne', region: 'Grand Est' },
  { code: '21', name: "Côte-d'Or", region: 'Bourgogne-Franche-Comté' },
  { code: '25', name: 'Doubs', region: 'Bourgogne-Franche-Comté' },
  { code: '39', name: 'Jura', region: 'Bourgogne-Franche-Comté' },
  { code: '58', name: 'Nièvre', region: 'Bourgogne-Franche-Comté' },
  { code: '70', name: 'Haute-Saône', region: 'Bourgogne-Franche-Comté' },
  { code: '71', name: 'Saône-et-Loire', region: 'Bourgogne-Franche-Comté' },
  { code: '89', name: 'Yonne', region: 'Bourgogne-Franche-Comté' },
  { code: '90', name: 'Territoire de Belfort', region: 'Bourgogne-Franche-Comté' },
  { code: '01', name: 'Ain', region: 'Auvergne-Rhône-Alpes' },
  { code: '69', name: 'Rhône', region: 'Auvergne-Rhône-Alpes' },
  { code: '02', name: 'Aisne', region: 'Hauts-de-France' },
];

export interface ShowcaseUniverse {
  id: string;
  title: string;
  subtitle: string;
  pages: string;
  categoryIds: string[];
  primaryCategoryId: string;
  image?: string;
}

export const SHOWCASE_UNIVERSES: ShowcaseUniverse[] = [
  {
    id: 'boucherie-boyaux-epices',
    title: 'Boyaux, épices & marinades',
    subtitle: 'Boyaux naturels et Nalos, épices complètes ELO, marinades, additifs, bouillons et condiments.',
    pages: 'p. 3–31',
    categoryIds: ['boucherie'],
    primaryCategoryId: 'boucherie',
    image: '/src/assets/images/univers_epices_boyaux_1797592190231.jpg',
  },
  {
    id: 'gammes-specifiques',
    title: 'Gamme BIO, fraîche & fumage',
    subtitle: 'Épices et marinades certifiées BIO, gratins et spaetzle sur commande, sciures de hêtre et chêne.',
    pages: 'p. 32–36',
    categoryIds: ['sciures', 'gamme-fraiche', 'gamme-bio'],
    primaryCategoryId: 'gamme-bio',
    image: '/src/assets/images/univers_gamme_bio_1797593783171.jpg',
  },
  {
    id: 'emballages-chaud-froid',
    title: 'Barquettes & emballages traiteur',
    subtitle: 'Barquettes scellables Alphacel, boîtes micro-ondables, aluminium, carton pâtissier et biosourcé.',
    pages: 'p. 37–75',
    categoryIds: ['emb-froid', 'emb-chaud', 'emb-autres', 'emb-bio', 'emb-alu', 'emb-carton'],
    primaryCategoryId: 'emb-chaud',
    image: '/src/assets/images/univers_emballages_pro_1797592190693.jpg',
  },
  {
    id: 'papier-sacs-sous-vide',
    title: 'Papier, sacs & sous-vide',
    subtitle: 'Papier boucherie, sacs kraft et cabas, sacs sous vide 90 µ ou cuisson, ficelles et filets.',
    pages: 'p. 76–104',
    categoryIds: ['papier', 'sacs-plastiques', 'sacs-kraft', 'corbeilles', 'aide-emb', 'sous-vide', 'ficelles'],
    primaryCategoryId: 'sous-vide',
    image: '/src/assets/images/univers_papier_sacs_1797593782320.jpg',
  },
  {
    id: 'vaisselle-vitrine',
    title: 'Arts de la table & vitrines',
    subtitle: 'Vaisselle jetable, serviettes, présentoirs, séparateurs, étiquettes et accessoires de vitrine.',
    pages: 'p. 86–90 & 126–132',
    categoryIds: ['vaisselle', 'vitrines'],
    primaryCategoryId: 'vitrines',
    image: '/src/assets/images/univers_arts_table_1797593783041.jpg',
  },
  {
    id: 'couteaux-affutage',
    title: 'Coutellerie & affûtage',
    subtitle: 'Couteaux Giesser, Victorinox, Fischer, Swibo, fusils, affûteurs, scies et lames à ruban.',
    pages: 'p. 105–114',
    categoryIds: ['couteaux'],
    primaryCategoryId: 'couteaux',
    image: '/src/assets/images/univers_coutellerie_pro_1797592192454.jpg',
  },
  {
    id: 'machines-materiel',
    title: 'Machines & petits matériels',
    subtitle: 'Hachoirs, trancheuses, cutters, machines sous vide, bacs gastro inox, chariots et thermoports.',
    pages: 'p. 115–125 & 137–139',
    categoryIds: ['machines', 'materiels'],
    primaryCategoryId: 'machines',
    image: '/src/assets/images/univers_machines_materiel_1797593783807.jpg',
  },
  {
    id: 'equipements-hygiene',
    title: 'Équipements & hygiène',
    subtitle: 'Chaussures de sécurité, gants anti-coupure, tabliers, charlottes et produits d’entretien pro.',
    pages: 'p. 133–136 & 140–145',
    categoryIds: ['equipements', 'menagers'],
    primaryCategoryId: 'equipements',
    image: '/src/assets/images/univers_equipements_hygiene_1797593786225.jpg',
  },
];

export interface SubcategoryNotices {
  isBio: boolean;
  surCommande: boolean;
  delaiNotice?: string;
  requiresUti: boolean;
  isMachine: boolean;
}

export function getSubcategoryNotices(
  categoryId: string,
  subcategory: CatalogSubcategory
): SubcategoryNotices {
  const subName = subcategory.name.toLowerCase();
  const isBio = categoryId === 'gamme-bio' || categoryId === 'emb-bio' || subName.includes('bio');
  const isMachine = categoryId === 'machines' && subName.includes('machines');
  const requiresUti =
    subcategory.id === 'boucherie/alcools-denatures' || subName.includes('alcools dénaturés');

  let surCommande = false;
  let delaiNotice: string | undefined;

  if (categoryId === 'gamme-fraiche') {
    surCommande = true;
    delaiNotice = 'Gamme fraîche disponible sur commande.';
  } else if (categoryId === 'gamme-bio') {
    surCommande = true;
    delaiNotice = 'Gamme BIO disponible sur commande (délai indicatif de 3 semaines).';
  } else if (categoryId === 'machines' || subName.includes('sur commande')) {
    surCommande = true;
    delaiNotice = 'Machines sur commande : contactez votre commercial au 09 86 17 83 44.';
  } else if (
    subcategory.id.includes('serviettes-sets-de-table') ||
    subName.includes('serviettes, sets')
  ) {
    surCommande = true;
    delaiNotice =
      'Pour certains coloris ou impressions signalés au catalogue : commander au minimum 3 semaines à l’avance.';
  }

  return {
    isBio,
    surCommande,
    delaiNotice,
    requiresUti,
    isMachine,
  };
}

export function getCategoryProductCount(category: CatalogCategory): number {
  return category.subcategories.reduce((sum, sub) => sum + sub.products.length, 0);
}

export function formatProductSpecSummary(p: CatalogProduct): string {
  const parts: string[] = [];
  if (p.calibre) parts.push(`Cal. ${p.calibre}`);
  if (p.dimensions) parts.push(p.dimensions);
  if (p.volume) parts.push(p.volume);
  if (p.dosage) parts.push(`Dosage ${p.dosage}`);
  if (p.conditionnement) parts.push(p.conditionnement);
  if (p.couleur) parts.push(p.couleur);
  if (p.matiere) parts.push(p.matiere);
  if (p.details) parts.push(p.details);
  if (p.ref_opercule) parts.push(`Opercule ${p.ref_opercule}`);
  return parts.join(' · ');
}

export interface SearchHit {
  category: CatalogCategory;
  subcategory: CatalogSubcategory;
  product: CatalogProduct;
  score: number;
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function searchCatalogue(query: string, limit = 80): SearchHit[] {
  const cleaned = normalize(query);
  if (cleaned.length < 2) return [];
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const category of CATALOGUE_DATA.categories) {
    const catNorm = normalize(category.name);
    for (const subcategory of category.subcategories) {
      const subNorm = normalize(subcategory.name);
      for (const product of subcategory.products) {
        const refNorm = normalize(product.ref ?? '');
        const nameNorm = normalize(product.name ?? '');
        const extraNorm = normalize(
          [
            product.details,
            product.notes,
            product.calibre,
            product.dimensions,
            product.conditionnement,
            product.couleur,
            product.matiere,
            product.dosage,
            product.volume,
          ]
            .filter(Boolean)
            .join(' ')
        );

        const haystack = `${refNorm} ${nameNorm} ${subNorm} ${catNorm} ${extraNorm}`;
        const matchesAll = tokens.every((t) => haystack.includes(t));
        if (!matchesAll) continue;

        let score = 1;
        if (refNorm === cleaned) score += 100;
        else if (refNorm.startsWith(cleaned)) score += 60;
        else if (tokens.some((t) => refNorm.includes(t))) score += 30;
        if (nameNorm.includes(cleaned)) score += 20;
        if (subNorm.includes(cleaned)) score += 10;

        hits.push({ category, subcategory, product, score });
      }
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}
