import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link } from '../components/RouterLink';
import { COMPANY_INFO } from '../data/catalogue';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Demande de renseignements');
  const [message, setMessage] = useState('');
  const [rgpdAccepted, setRgpdAccepted] = useState(false);
  const [website, setWebsite] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentResult, setSentResult] = useState<{ referenceId: string; message: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Veuillez indiquer votre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Veuillez renseigner une adresse e-mail valide.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Veuillez rédiger votre message.');
      return;
    }
    if (!rgpdAccepted) {
      setErrorMsg('Veuillez accepter le traitement de vos données pour recevoir une réponse.');
      return;
    }

    setIsSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          rgpdAccepted,
          website,
        }),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
      };
      if (!resp.ok || !data.ok) {
        setErrorMsg(
          data.error || 'Une erreur est survenue. Appelez-nous au 09 86 17 83 44.'
        );
        return;
      }
      setSentResult({
        referenceId: data.referenceId || 'MSG',
        message: data.message || 'Votre message a bien été transmis.',
      });
    } catch {
      setErrorMsg('Impossible de joindre le serveur. Appelez-nous au 09 86 17 83 44.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F1EC] min-h-screen">
      <section className="bg-[#1C1917] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
            À votre écoute à Éloyes (Vosges)
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">Contactez-nous</h1>
          <p className="text-[#D6D3D1] text-sm sm:text-base max-w-2xl">
            Une question sur un produit, une tournée commerciale ou le retrait d&apos;une commande
            ? Notre équipe administrative et commerciale vous répond directement.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Contact Info + Pickup Hours + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E7E1D8] bg-white p-6 space-y-5 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">Nos coordonnées</h2>

            <div className="space-y-4 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-3.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] hover:border-[#E85D04] transition-colors"
              >
                <Phone className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                    Téléphone
                  </p>
                  <p className="font-bold text-base text-[#1C1917] tabular-nums">
                    {COMPANY_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-start gap-3.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] hover:border-[#E85D04] transition-colors"
              >
                <Mail className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                    E-mail
                  </p>
                  <p className="font-bold text-base text-[#1C1917]">{COMPANY_INFO.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <MapPin className="h-5 w-5 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                    Adresse
                  </p>
                  <p className="font-bold text-base text-[#1C1917]">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E85D04]/30 bg-[#FFF3EB] p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-[#E85D04]" aria-hidden="true" />
              <h2 className="font-serif text-xl font-bold text-[#1C1917]">
                Retrait des commandes
              </h2>
            </div>
            <p className="text-sm text-[#44403C]">{COMPANY_INFO.pickupSchedule.notice}</p>
            <ul className="space-y-1.5 text-sm font-bold text-[#1C1917]">
              {COMPANY_INFO.pickupSchedule.slots.map((slot) => (
                <li
                  key={slot.day}
                  className="flex items-center justify-between border-b border-[#E85D04]/15 pb-1.5 last:border-b-0"
                >
                  <span>{slot.day}</span>
                  <span className="tabular-nums">{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-2xl border border-[#E7E1D8] bg-white overflow-hidden shadow-xs">
            <iframe
              title="Localisation Eloydis — 3bis ZI de la Plaine, 88510 Éloyes"
              src="https://maps.google.com/maps?q=3bis%20ZI%20de%20la%20Plaine%2C%2088510%20Eloyes%2C%20France&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-4 py-3 text-xs text-[#57534E] flex items-center justify-between border-t border-[#E7E1D8]">
              <span>3bis ZI de la Plaine, 88510 Éloyes</span>
              <a
                href="https://maps.google.com/?q=3bis+ZI+de+la+Plaine,+88510+Eloyes,+France"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#E85D04] hover:underline"
              >
                Ouvrir dans Maps
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Contact form */}
        <div className="lg:col-span-7">
          {sentResult ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 sm:p-10 text-center space-y-4 shadow-xs">
              <div className="mx-auto h-14 w-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-bold text-emerald-800">
                Réf. {sentResult.referenceId}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1C1917]">Message envoyé</h2>
              <p className="text-[#57534E] text-base">{sentResult.message}</p>
              <button
                type="button"
                onClick={() => {
                  setSentResult(null);
                  setMessage('');
                }}
                className="rounded-full bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E7E1D8] bg-white p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div className="border-b border-[#F4F1EC] pb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                  Écrire à notre équipe
                </h2>
                <Link to="/devis" className="text-xs font-bold text-[#E85D04] hover:underline">
                  Besoin d&apos;un devis détaillé ? →
                </Link>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Site web</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Nom complet <span className="text-[#E85D04]">*</span>
                  </label>
                  <input
                    id="contact-name"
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
                    htmlFor="contact-company"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Société / Association
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optionnel"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    E-mail <span className="text-[#E85D04]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@exemple.fr"
                    className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-[#1C1917] mb-1.5"
                  >
                    Téléphone
                  </label>
                  <input
                    id="contact-phone"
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
                  htmlFor="contact-subject"
                  className="block text-xs font-bold text-[#1C1917] mb-1.5"
                >
                  Objet de votre message
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-2.5 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#1C1917] mb-1.5"
                >
                  Message <span className="text-[#E85D04]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Votre question ou demande de rendez-vous avec un commercial..."
                  className="w-full rounded-xl border border-[#D6CFC5] bg-[#FAF8F5] px-4 py-3 text-sm focus:border-[#E85D04] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="contact-rgpd"
                  type="checkbox"
                  checked={rgpdAccepted}
                  onChange={(e) => setRgpdAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#D6CFC5] text-[#E85D04] focus:ring-[#E85D04]"
                />
                <label htmlFor="contact-rgpd" className="text-xs text-[#57534E] leading-relaxed">
                  J&apos;accepte que mes coordonnées soient traitées par Eloydis afin de répondre à
                  ma demande, conformément à la{' '}
                  <Link to="/confidentialite" className="font-bold text-[#E85D04] underline">
                    politique de confidentialité
                  </Link>
                  . <span className="text-[#E85D04]">*</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#C84D00] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
