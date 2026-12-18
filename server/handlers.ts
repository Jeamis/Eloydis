import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';

export interface ApiRequest {
  method?: string;
  ip?: string;
  protocol?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => unknown;
  json: (payload: unknown) => unknown;
  send: (payload: string) => unknown;
}

const RECIPIENT_EMAIL = process.env.QUOTE_RECIPIENT_EMAIL || 'contact@eloydis.fr';

// Lightweight in-memory rate limiting per IP
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getHeader(req: ApiRequest, name: string): string {
  const val = req.headers[name.toLowerCase()];
  if (Array.isArray(val)) return val[0] || '';
  return val || '';
}

function getClientIp(req: ApiRequest): string {
  const forwarded = getHeader(req, 'x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function getRequestBody(req: ApiRequest): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  return {};
}

function getBaseUrl(req: ApiRequest): string {
  const envUrl = process.env.APP_URL?.trim().replace(/\/$/, '');
  if (envUrl && envUrl !== 'MY_APP_URL') return envUrl;
  const proto = getHeader(req, 'x-forwarded-proto') || req.protocol || 'https';
  const host = getHeader(req, 'x-forwarded-host') || getHeader(req, 'host') || 'www.eloydis.fr';
  return `${proto}://${host}`;
}

function cleanSingleLine(val: unknown, maxLen = 200): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n\t\0<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(val: unknown, maxLen = 4000): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\0/g, '').trim().slice(0, maxLen);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_ACTIVITIES = new Set([
  'boucher-charcutier',
  'traiteur',
  'restaurateur',
  'boulanger-patissier',
  'association',
  'particulier',
  'autre',
]);

const ACTIVITY_LABELS: Record<string, string> = {
  'boucher-charcutier': 'Boucher / Charcutier',
  traiteur: 'Traiteur',
  restaurateur: 'Restaurateur / Hôtellerie',
  'boulanger-patissier': 'Boulanger / Pâtissier',
  association: 'Association / Collectivité',
  particulier: 'Particulier',
  autre: 'Autre professionnel',
};

const FALLBACK_CATEGORY_IDS = [
  'boucherie',
  'sciures',
  'gamme-fraiche',
  'gamme-bio',
  'emb-froid',
  'emb-chaud',
  'emb-autres',
  'emb-bio',
  'emb-alu',
  'emb-carton',
  'papier',
  'sacs-plastiques',
  'sacs-kraft',
  'vaisselle',
  'corbeilles',
  'aide-emb',
  'sous-vide',
  'ficelles',
  'couteaux',
  'machines',
  'vitrines',
  'equipements',
  'materiels',
  'menagers',
];

interface QuoteItemPayload {
  ref: string;
  designation: string;
  conditionnement: string;
  quantity: string;
}

async function dispatchEmail(params: {
  subject: string;
  replyTo: string;
  text: string;
  html: string;
}): Promise<'resend' | 'smtp' | 'preview'> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddr = process.env.SMTP_FROM?.trim() || 'Eloydis Site Web <onboarding@resend.dev>';
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [RECIPIENT_EMAIL],
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Erreur Resend (${resp.status}): ${errText}`);
    }
    return 'resend';
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || smtpUser,
      to: RECIPIENT_EMAIL,
      replyTo: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return 'smtp';
  }

  return 'preview';
}

function loadCategoryIds(): string[] {
  const candidates = [
    path.resolve(process.cwd(), 'src/data/catalogue.json'),
    path.resolve(process.cwd(), 'public/assets/aistudio/catalogue_eloydis_d341ca13.json'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw) as { categories?: Array<{ id: string }> };
        if (parsed.categories && parsed.categories.length > 0) {
          return parsed.categories.map((c) => c.id);
        }
      }
    } catch {
      // Fallback below
    }
  }
  return FALLBACK_CATEGORY_IDS;
}

export function handleHealth(_req: ApiRequest, res: ApiResponse): void {
  res.status(200).json({ ok: true, service: 'eloydis-web' });
}

export async function handleDevis(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Méthode non autorisée.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      ok: false,
      error:
        'Trop de demandes envoyées. Merci de patienter quelques minutes ou d’appeler le 09 86 17 83 44.',
    });
    return;
  }

  const body = getRequestBody(req);

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({
      ok: true,
      referenceId: `DEV-${Date.now().toString(36).toUpperCase()}`,
      message: 'Votre demande de devis a bien été enregistrée.',
    });
    return;
  }

  const fullName = cleanSingleLine(body.fullName, 120);
  const company = cleanSingleLine(body.company, 150);
  const activityType = cleanSingleLine(body.activityType, 60);
  const department = cleanSingleLine(body.department, 80);
  const email = cleanSingleLine(body.email, 160);
  const phone = cleanSingleLine(body.phone, 40);
  const message = cleanMultiLine(body.message, 4000);
  const rgpdAccepted = body.rgpdAccepted === true;

  if (fullName.length < 2) {
    res.status(400).json({ ok: false, error: 'Veuillez renseigner votre nom complet.' });
    return;
  }
  if (!EMAIL_REGEX.test(email)) {
    res.status(400).json({ ok: false, error: 'Veuillez indiquer une adresse e-mail valide.' });
    return;
  }
  if (!ALLOWED_ACTIVITIES.has(activityType)) {
    res.status(400).json({ ok: false, error: 'Veuillez sélectionner votre type d’activité.' });
    return;
  }
  if (!rgpdAccepted) {
    res.status(400).json({
      ok: false,
      error: 'Veuillez accepter le traitement de vos données pour que nous puissions vous répondre.',
    });
    return;
  }

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
  const items: QuoteItemPayload[] = rawItems
    .map((entry) => {
      const obj = (entry ?? {}) as Record<string, unknown>;
      return {
        ref: cleanSingleLine(obj.ref, 80) || 'À préciser',
        designation: cleanSingleLine(obj.designation, 200),
        conditionnement: cleanSingleLine(obj.conditionnement, 160),
        quantity: cleanSingleLine(obj.quantity, 40) || '1',
      };
    })
    .filter((item) => item.designation.length > 0 || item.ref !== 'À préciser');

  if (items.length === 0 && message.length < 5) {
    res.status(400).json({
      ok: false,
      error: 'Merci d’ajouter au moins un produit ou de décrire votre besoin dans le message.',
    });
    return;
  }

  const referenceId = `DEV-${Date.now().toString(36).toUpperCase()}`;
  const activityLabel = ACTIVITY_LABELS[activityType] || activityType;

  const itemLinesText = items.length
    ? items
        .map(
          (item, idx) =>
            `${idx + 1}. [${item.ref}] ${item.designation}${item.conditionnement ? ` (${item.conditionnement})` : ''} — Qté : ${item.quantity}`
        )
        .join('\n')
    : 'Aucune référence sélectionnée (demande libre dans le message).';

  const textBody = [
    `Nouvelle demande de devis (${referenceId}) — Eloydis`,
    `--------------------------------------------------`,
    `Nom complet : ${fullName}`,
    `Société / Établissement : ${company || 'Non renseigné'}`,
    `Type d'activité : ${activityLabel}`,
    `Département : ${department || 'Non renseigné'}`,
    `E-mail : ${email}`,
    `Téléphone : ${phone || 'Non renseigné'}`,
    ``,
    `Produits demandés :`,
    itemLinesText,
    ``,
    `Message / Précisions :`,
    message || 'Aucun message complémentaire.',
  ].join('\n');

  const itemRowsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e7e1d8;font-family:monospace;">${escapeHtml(item.ref)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e7e1d8;">${escapeHtml(item.designation)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e7e1d8;">${escapeHtml(item.conditionnement || '—')}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e7e1d8;font-weight:bold;">${escapeHtml(item.quantity)}</td>
      </tr>`
    )
    .join('');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;color:#1c1917;max-width:680px;margin:0 auto;">
      <h2 style="color:#e85d04;margin-bottom:4px;">Demande de devis ${escapeHtml(referenceId)}</h2>
      <p style="color:#57534e;margin-top:0;">Reçue depuis le site eloydis.fr</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0;background:#faf8f5;padding:12px;">
        <tr><td style="padding:6px 10px;font-weight:bold;">Nom complet</td><td style="padding:6px 10px;">${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding:6px 10px;font-weight:bold;">Société</td><td style="padding:6px 10px;">${escapeHtml(company || 'Non renseigné')}</td></tr>
        <tr><td style="padding:6px 10px;font-weight:bold;">Activité</td><td style="padding:6px 10px;">${escapeHtml(activityLabel)}</td></tr>
        <tr><td style="padding:6px 10px;font-weight:bold;">Département</td><td style="padding:6px 10px;">${escapeHtml(department || 'Non renseigné')}</td></tr>
        <tr><td style="padding:6px 10px;font-weight:bold;">E-mail</td><td style="padding:6px 10px;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding:6px 10px;font-weight:bold;">Téléphone</td><td style="padding:6px 10px;">${escapeHtml(phone || 'Non renseigné')}</td></tr>
      </table>
      <h3 style="margin-bottom:8px;">Références souhaitées (${items.length})</h3>
      ${
        items.length > 0
          ? `<table style="width:100%;border-collapse:collapse;border:1px solid #e7e1d8;font-size:14px;">
              <thead>
                <tr style="background:#f4f1ec;text-align:left;">
                  <th style="padding:8px 10px;">Référence</th>
                  <th style="padding:8px 10px;">Désignation</th>
                  <th style="padding:8px 10px;">Détails / Cond.</th>
                  <th style="padding:8px 10px;">Qté</th>
                </tr>
              </thead>
              <tbody>${itemRowsHtml}</tbody>
            </table>`
          : '<p>Aucune référence sélectionnée.</p>'
      }
      <h3 style="margin-top:20px;margin-bottom:8px;">Message</h3>
      <p style="white-space:pre-line;background:#faf8f5;padding:12px;border:1px solid #e7e1d8;">${escapeHtml(message || 'Aucun message complémentaire.')}</p>
    </div>
  `;

  try {
    const mode = await dispatchEmail({
      subject: `[Devis ${referenceId}] ${company || fullName} (${activityLabel})`,
      replyTo: email,
      text: textBody,
      html: htmlBody,
    });

    console.info(
      `[devis] ${referenceId} traité via mode="${mode}" pour "${activityLabel}" (${items.length} réf.)`
    );

    res.status(200).json({
      ok: true,
      referenceId,
      mode,
      message: 'Votre demande de devis a bien été transmise à notre équipe. Réponse sous 24 h ouvrées.',
    });
  } catch (err) {
    console.error('[devis] Échec envoi e-mail:', err instanceof Error ? err.message : err);
    res.status(502).json({
      ok: false,
      error:
        'L’envoi automatique a rencontré un incident technique. Vous pouvez nous joindre directement au 09 86 17 83 44 ou à contact@eloydis.fr.',
    });
  }
}

export async function handleContact(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Méthode non autorisée.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      ok: false,
      error: 'Trop de messages envoyés. Merci de réessayer dans quelques minutes.',
    });
    return;
  }

  const body = getRequestBody(req);
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, message: 'Votre message a bien été transmis.' });
    return;
  }

  const fullName = cleanSingleLine(body.fullName, 120);
  const company = cleanSingleLine(body.company, 150);
  const email = cleanSingleLine(body.email, 160);
  const phone = cleanSingleLine(body.phone, 40);
  const subject = cleanSingleLine(body.subject, 160) || 'Prise de contact depuis le site';
  const message = cleanMultiLine(body.message, 4000);
  const rgpdAccepted = body.rgpdAccepted === true;

  if (fullName.length < 2) {
    res.status(400).json({ ok: false, error: 'Veuillez renseigner votre nom complet.' });
    return;
  }
  if (!EMAIL_REGEX.test(email)) {
    res.status(400).json({ ok: false, error: 'Veuillez indiquer une adresse e-mail valide.' });
    return;
  }
  if (message.length < 5) {
    res.status(400).json({ ok: false, error: 'Veuillez rédiger votre message.' });
    return;
  }
  if (!rgpdAccepted) {
    res.status(400).json({
      ok: false,
      error: 'Veuillez accepter le traitement de vos données pour recevoir une réponse.',
    });
    return;
  }

  const referenceId = `MSG-${Date.now().toString(36).toUpperCase()}`;
  const textBody = [
    `Message de contact (${referenceId}) — Eloydis`,
    `Nom : ${fullName}`,
    `Société : ${company || 'Non renseigné'}`,
    `E-mail : ${email}`,
    `Téléphone : ${phone || 'Non renseigné'}`,
    `Objet : ${subject}`,
    ``,
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;color:#1c1917;max-width:640px;">
      <h2 style="color:#e85d04;">Message de contact ${escapeHtml(referenceId)}</h2>
      <p><strong>Nom :</strong> ${escapeHtml(fullName)}<br/>
      <strong>Société :</strong> ${escapeHtml(company || 'Non renseigné')}<br/>
      <strong>E-mail :</strong> ${escapeHtml(email)}<br/>
      <strong>Téléphone :</strong> ${escapeHtml(phone || 'Non renseigné')}<br/>
      <strong>Objet :</strong> ${escapeHtml(subject)}</p>
      <p style="white-space:pre-line;background:#faf8f5;padding:12px;border:1px solid #e7e1d8;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const mode = await dispatchEmail({
      subject: `[Contact] ${subject} — ${fullName}`,
      replyTo: email,
      text: textBody,
      html: htmlBody,
    });

    console.info(`[contact] ${referenceId} traité via mode="${mode}"`);
    res.status(200).json({
      ok: true,
      referenceId,
      mode,
      message:
        'Votre message a bien été transmis à notre équipe. Nous vous répondrons dans les meilleurs délais.',
    });
  } catch (err) {
    console.error('[contact] Échec envoi e-mail:', err instanceof Error ? err.message : err);
    res.status(502).json({
      ok: false,
      error:
        'Impossible d’envoyer le message pour le moment. Contactez-nous au 09 86 17 83 44 ou à contact@eloydis.fr.',
    });
  }
}

export function handleRobots(req: ApiRequest, res: ApiResponse): void {
  const baseUrl = getBaseUrl(req);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res
    .status(200)
    .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
}

export function handleSitemap(req: ApiRequest, res: ApiResponse): void {
  const baseUrl = getBaseUrl(req);
  const staticRoutes = [
    '/',
    '/entreprise',
    '/produits',
    '/devis',
    '/contact',
    '/mentions-legales',
    '/confidentialite',
    '/conditions-utilisation',
    '/cgv',
  ];
  const catRoutes = loadCategoryIds().map((id) => `/produits/${encodeURIComponent(id)}`);
  const allUrls = [...staticRoutes, ...catRoutes]
    .map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(baseUrl + route)}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res
    .status(200)
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls}\n</urlset>\n`
    );
}
