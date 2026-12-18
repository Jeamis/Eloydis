# Eloydis — Site vitrine & catalogue professionnel

Site vitrine et catalogue B2B/B2C d'Eloydis (Éloyes, Vosges), fournisseur pour les métiers de bouche depuis 2012.
Aucun prix n'est affiché en ligne : l'ensemble des références fonctionne sur demande de devis.

## Fonctionnalités principales

- **Accueil** (`/`): Présentation de l'entreprise familiale, valeurs (Qualité, Service, Proximité, Confiance), 8 univers produits reliés au catalogue 2025, couverture commerciale sur 21 départements et accès direct au catalogue PDF.
- **L'entreprise** (`/entreprise`): Histoire depuis 2012 à Éloyes, profils clients (professionnels, associations, particuliers) et explorateur interactif des 21 départements couverts.
- **Nos produits** (`/produits` et `/produits/:categoryId`): Intégralité des **24 catégories**, **251 sous-catégories** et **1 848 lignes produits** du catalogue 2025 avec recherche instantanée par référence ou mot-clé, tableaux de caractéristiques (calibres, dimensions, contenances, dosages, conditionnements), mentions spécifiques (Code UTI sur les alcools dénaturés, délais 3 semaines BIO/serviettes, machines sur commande) et bouton **Ajouter au devis**.
- **Demande de devis** (`/devis` + tiroir latéral): Sélection de session sans compte ni panier marchand, ajout manuel de références, validation client/serveur, protection anti-spam (honeypot + limitation par IP) et envoi par e-mail.
- **Contact** (`/contact`): Coordonnées directes (`09 86 17 83 44`, `contact@eloydis.fr`), créneaux de retrait pour associations et particuliers, carte Google Maps intégrée (`3bis ZI de la Plaine, 88510 Éloyes`) et formulaire de contact.
- **Pages légales**: `/mentions-legales`, `/confidentialite`, `/conditions-utilisation`, `/cgv` (compléter les mentions entre crochets `[À compléter par le client]` : SIRET, RCS Épinal, TVA, hébergeur).
- **SEO**: Balises Open Graph, données structurées `LocalBusiness`, `/robots.txt` et `/sitemap.xml` générés côté serveur.

## Mettre à jour le catalogue ou les textes

- **Produits & catégories**: Modifier `/src/data/catalogue.json` (et synchroniser si besoin `/public/assets/aistudio/catalogue_eloydis_d341ca13.json` utilisé pour le `sitemap.xml`). Les groupements d'accueil et constantes société (`COMPANY_INFO`, `COVERED_DEPARTMENTS`, `SHOWCASE_UNIVERSES`) se trouvent dans `/src/data/catalogue.ts`.
- **Textes et pages**:
  - Accueil : `/src/pages/HomePage.tsx`
  - L'entreprise : `/src/pages/CompanyPage.tsx`
  - Catalogue : `/src/pages/CatalogPage.tsx`
  - Formulaire de devis : `/src/pages/QuotePage.tsx`
  - Contact & retrait : `/src/pages/ContactPage.tsx`
  - Pages légales : `/src/pages/LegalPages.tsx`

## Configuration de l'envoi d'e-mails (`/api/devis` et `/api/contact`)

Copier `.env.example` vers `.env` et renseigner au choix **Resend** ou **SMTP** :

1. **Via Resend** (recommandé en production) :
   - `RESEND_API_KEY` : clé API Resend
   - `SMTP_FROM` : adresse d'expédition vérifiée sur votre domaine (ex. `Eloydis <noreply@eloydis.fr>`)
2. **Via SMTP (Nodemailer)** :
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
3. **Destinataire** :
   - `QUOTE_RECIPIENT_EMAIL=contact@eloydis.fr`

Sans configuration e-mail, les formulaires fonctionnent en mode aperçu (validation et journalisation serveur sans envoi externe).

## Commandes

- Développement : `npm run dev` (serveur Express + Vite sur le port `3000`)
- Vérification TypeScript : `npm run lint`
- Build de production : `npm run build`
- Démarrage production (Node) : `npm start` (`node server.ts`)

## Déploiement sur GitHub & Vercel

Le projet est prêt pour un déploiement direct depuis GitHub sur **Vercel** grâce à `vercel.json` et aux fonctions serverless dans `/api/` :

1. Poussez le dépôt sur GitHub (`.env*` et `dist/` sont ignorés via `.gitignore`).
2. Importez le dépôt dans Vercel (Framework Preset : **Vite**, Build Command : `npm run build`, Output Directory : `dist`).
3. Dans **Project Settings → Environment Variables**, ajoutez :
   - `APP_URL` : votre URL finale (ex. `https://www.eloydis.fr`)
   - `QUOTE_RECIPIENT_EMAIL` : `contact@eloydis.fr`
   - `RESEND_API_KEY` (ou `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`)
4. Les routes React (`/entreprise`, `/produits/...`, `/devis`, `/contact`), les endpoints `/api/devis` et `/api/contact`, ainsi que `/robots.txt` et `/sitemap.xml` sont routés automatiquement par `vercel.json`.

