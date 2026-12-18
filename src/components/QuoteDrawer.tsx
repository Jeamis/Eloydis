import { useEffect } from 'react';
import { ArrowRight, ClipboardList, Trash2, X } from 'lucide-react';
import { useQuoteSelection } from '../context/QuoteContext';
import { useRouter } from './RouterLink';

export function QuoteDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, clearItems } =
    useQuoteSelection();
  const { navigate } = useRouter();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sélection de produits pour demande de devis"
      onClick={closeDrawer}
    >
      <div
        className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E7E1D8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E7E1D8] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#E85D04]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
                Ma sélection devis
              </h2>
              <p className="text-xs text-[#57534E]">
                {items.length} référence{items.length > 1 ? 's' : ''} — tarif sur devis
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fermer la sélection devis"
            className="p-2 rounded-lg text-[#57534E] hover:bg-[#F4F1EC] hover:text-[#1C1917] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-[#57534E]">
                Votre sélection est vide pour le moment. Parcourez le catalogue pour ajouter des
                références à chiffrer.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/produits');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84D00] cursor-pointer"
              >
                Explorer le catalogue
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E7E1D8] bg-[#FAF8F5] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#E85D04]">
                      {item.ref}
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#1C1917] leading-snug">
                      {item.designation}
                    </h3>
                    {item.conditionnement && (
                      <p className="text-xs text-[#57534E] mt-0.5">{item.conditionnement}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Retirer ${item.designation}`}
                    className="p-1 text-[#78716C] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <label
                    htmlFor={`drawer-qty-${item.id}`}
                    className="text-xs font-bold text-[#57534E]"
                  >
                    Quantité souhaitée
                  </label>
                  <input
                    id={`drawer-qty-${item.id}`}
                    type="text"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, e.target.value)}
                    placeholder="ex. 2"
                    className="w-28 rounded-lg border border-[#D6CFC5] bg-white px-2.5 py-1 text-sm text-right font-mono tabular-nums focus:border-[#E85D04] focus:outline-none"
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E7E1D8] px-6 py-5 bg-[#FAF8F5] space-y-3">
            <p className="text-xs text-[#57534E]">
              Aucun paiement en ligne. Notre équipe commerciale vous transmet un devis personnalisé
              sous 24 h ouvrées.
            </p>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                navigate('/devis');
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E85D04] px-5 py-3 text-sm font-bold text-white hover:bg-[#C84D00] transition-colors cursor-pointer"
            >
              <span>Finaliser la demande de devis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={clearItems}
              className="w-full text-xs font-bold text-[#57534E] hover:text-[#1C1917] py-1 cursor-pointer"
            >
              Vider la sélection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
