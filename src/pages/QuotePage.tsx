import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Phone,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { Link } from '../components/RouterLink';
import { useQuoteSelection } from '../context/QuoteContext';
import { COMPANY_INFO, COVERED_DEPARTMENTS } from '../data/catalogue';

const ACTIVITY_OPTIONS = [
  { value: 'boucher-charcutier', label: 'Boucher / Charcutier' },
  { value: 'traiteur', label: 'Traiteur' },
  { value: 'restaurateur', label: 'Restaurateur / Hôtellerie' },
  { value: 'boulanger-patissier', label: 'Boulanger / Pâtissier' },
  { value: 'association', label: 'Association / Collectivité' },
  { value: 'particulier', label: 'Particulier' },
  { value: 'autre', label: 'Autre professionnel' },
];

export function QuotePage() {
  const { items, addCustomLine, updateQuantity, removeItem, clearItems } = useQuoteSelection();

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [activityType, setActivityType] = useState('boucher-charcutier');
  const [department, setDepartment] = useState('88 — Vosges');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [rgpdAccepted, setRgpdAccepted] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [customRef, setCustomRef] = useState('');
  const [customDesignation, setCustomDesignation] = useState('');
  const [customQty, setCustomQty] = useState('1');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleAddCustomRow = () => {
    if (!customDesignation.trim() && !customRef.trim()) return;
    addCustomLine(
      customRef.trim() || 'À préciser',
      customDesignation.trim() || customRef.trim(),
      customQty.trim() || '1'
    );
    setCustomRef('');
    setCustomDesignation('');
    setCustomQty('1');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Veuillez renseigner une adresse e-mail valide.');
      return;
    }
    if (!rgpdAccepted) {
      setErrorMsg('Veuillez accepter le traitement de vos données pour recevoir votre devis.');
      return;
    }
    if (items.length === 0 && message.trim().length < 5) {
      setErrorMsg(
        'Ajoutez au moins une référence à votre sélection ou décrivez votre besoin dans le message.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          company: company.trim(),
          activityType,
          department,
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          rgpdAccepted,
          website,
          items: items.map((item) => ({
            ref: item.ref,
            designation: item.designation,
            conditionnement: item.conditionnement,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
      };
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            'Une erreur est survenue lors de l’envoi. Merci de réessayer ou d’appeler le 09 86 17 83 44.'
        );
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId || 'DEVIS',
        message:
          data.message ||
          'Votre demande de devis a bien été transmise. Réponse sous 24 h ouvrées.',
      });
      clearItems();
    } catch {
      setErrorMsg(
        'Connexion impossible avec le serveur. Contactez-nous directement au 09 86 17 83 44.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <section className="bg-[#1C1917] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
              Sur mesure · Sans engagement
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Demande de devis
            </h1>
            <p className="text-[#D6D3D1] text-sm sm:text-base max-w-2xl">
              Aucun prix n&apos;est affiché sur le site : transmettez-nous vos références ou besoins
              et recevez un chiffrage personnalisé sous 24 h ouvrées.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/10 text-xs sm:text-sm">
            <div>
              <span className="font-mono font-bold text-[#FDBA74]">01. Sélection</span>
              <p className="text-[#D6D3D1] mt-0.5">
                Ajoutez vos références du catalogue ou saisissez un besoin libre.
              </p>
            </div>
            <div>
              <span className="font-mono font-bold text-[#FDBA74]">02. Étude à Éloyes</span>
              <p className="text-[#D6D3D1] mt-0.5">
                Notre équipe vérifie disponibilités, calibrages et conditions de livraison.
              </p>
            </div>
            <div>
              <span className="font-mono font-bold text-[#FDBA74]">03. Réponse 24 h ouvrées</span>
              <p className="text-[#D6D3D1] mt-0.5">
                Réception de votre devis chiffré par e-mail ou échange téléphonique.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {successInfo ? (
          <div className="max-w-2xl mx-auto rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="mx-auto h-14 w-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs font-bold text-emerald-800">
              Dossier {successInfo.referenceId}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1C1917]">
              Demande de devis envoyée
            </h2>
            <p className="text-[#57534E] text-base leading-relaxed">{successInfo.message}</p>
            <div className="pt-3 flex flex-wrap justify-center gap-3">
              <Link
                to="/produits"
                className="rounded-full bg-[#E85D04] px-6 py-3 text-sm font-bold text-white hover:bg-[#C84D00]"
              >
                Retourner au catalogue
              </Link>
              <button
                type="button"
                onClick={() => setSuccessInfo(null)}
                className="rounded-full border border-[#D6CFC5] px-6 py-3 text-sm font-bold text-[#1C1917] hover:border-[#E85D04] cursor-pointer"
              >
                Nouvelle demande
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form column */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 rounded-2xl border border-[#E7E1D8] bg-white p-6 sm:p-8 space-y-6 shadow-xs"
            >
              <div className="border-b border-[#F4F1EC] pb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                  Vos coordonnées &amp; besoin
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C84D00]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Réponse sous 24 h ouvrées
                </span>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              {/* Honeypot invisible field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="quote-website">Site web</label>
                <input
                  id="quote-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                    Nom complet <span className="text-[#E85D04]">*</span>
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jean Dupont"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Société / Établissement
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Boucherie du Centre"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-activity"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Type d&apos;activité <span className="text-[#E85D04]">*</span>
                  </label>
                  <select
                    id="quote-activity"
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  >
                    {ACTIVITY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-dept"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Département
                  </label>
                  <select
                    id="quote-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  >
                    {COVERED_DEPARTMENTS.map((d) => (
                      <option key={d.code} value={`${d.code} — ${d.name}`}>
                        {d.code} — {d.name}
                      </option>
                    ))}
                    <option value="Autre département (France)">Autre département (France)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Adresse e-mail <span className="text-[#E85D04]">*</span>
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@entreprise.fr"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Téléphone
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="06 00 00 00 00"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-xs font-bold text-[#1C1917] mb-1.5"
                >
                  Précisions, calibrages, fréquence ou date souhaitée
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez vos volumes estimés, contraintes de livraison ou retrait, code UTI pour les alcools dénaturés, ou toute référence non listée..."
                  className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-3 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input
                  id="quote-rgpd"
                  type="checkbox"
                  checked={rgpdAccepted}
                  onChange={(e) => setRgpdAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#D6CFC5] text-[#E85D04] focus:ring-[#E85D04]"
                />
                <label htmlFor="quote-rgpd" className="text-xs text-[#57534E] leading-relaxed">
                  J&apos;accepte que les informations saisies soient utilisées par Eloydis pour
                  traiter ma demande de devis conformément à la{' '}
                  <Link to="/confidentialite" className="font-bold text-[#E85D04] underline">
                    politique de confidentialité
                  </Link>
                  . <span className="text-[#E85D04]">*</span>
                </label>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#C84D00] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande de devis'}</span>
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#57534E] hover:text-[#1C1917]"
                >
                  <Phone className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                  <span className="tabular-nums">Ou par téléphone : {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </form>

            {/* Right column: Selected Products + Manual line adder */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#E7E1D8] bg-white p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between gap-2 border-b border-[#F4F1EC] pb-3">
                  <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                    Produits sélectionnés ({items.length})
                  </h2>
                  <Link to="/produits" className="text-xs font-bold text-[#E85D04] hover:underline">
                    + Catalogue
                  </Link>
                </div>

                {items.length === 0 ? (
                  <p className="text-sm text-[#57534E] py-3">
                    Aucune référence sélectionnée depuis le catalogue. Ajoutez des lignes ci-dessous
                    ou parcourez nos produits.
                  </p>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] p-3 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-xs font-semibold text-[#E85D04]">
                            {item.ref}
                          </span>
                          <p className="text-sm font-bold text-[#1C1917] truncate">
                            {item.designation}
                          </p>
                          {item.conditionnement && (
                            <p className="text-xs text-[#57534E] truncate">{item.conditionnement}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <input
                            type="text"
                            aria-label={`Quantité pour ${item.designation}`}
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, e.target.value)}
                            className="w-20 rounded-lg border border-[#D6CFC5] bg-white px-2 py-1 text-xs font-mono text-right"
                          />
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Supprimer ${item.designation}`}
                            className="p-1 text-[#78716C] hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Manual reference quick add */}
                <div className="pt-4 border-t border-[#F4F1EC] space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
                    Ajouter une référence manuellement
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={customRef}
                      onChange={(e) => setCustomRef(e.target.value)}
                      placeholder="Réf. (ex. SSV-2030)"
                      className="rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-3 py-2 text-xs font-mono focus:border-[#E85D04] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={customDesignation}
                      onChange={(e) => setCustomDesignation(e.target.value)}
                      placeholder="Désignation du produit"
                      className="sm:col-span-2 rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-3 py-2 text-xs focus:border-[#E85D04] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customQty}
                      onChange={(e) => setCustomQty(e.target.value)}
                      placeholder="Qté"
                      aria-label="Quantité pour la référence manuelle"
                      className="w-24 rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-3 py-2 text-xs font-mono focus:border-[#E85D04] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomRow}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E85D04] bg-[#FFF3EB] px-4 py-2 text-xs font-bold text-[#C84D00] hover:bg-[#E85D04] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ajouter cette ligne</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E1D8] bg-[#FAF8F5] p-5 space-y-2 text-xs text-[#57534E]">
                <p className="font-bold text-[#1C1917]">
                  Retrait des commandes (associations &amp; particuliers)
                </p>
                <p>{COMPANY_INFO.pickupSchedule.notice}</p>
                <ul className="space-y-0.5 text-[#1C1917] font-bold">
                  {COMPANY_INFO.pickupSchedule.slots.map((slot) => (
                    <li key={slot.day}>
                      {slot.day} : {slot.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
