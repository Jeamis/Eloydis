import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CatalogProduct } from '../data/catalogue';

export interface QuoteSelectionItem {
  id: string;
  ref: string;
  designation: string;
  conditionnement: string;
  categoryName: string;
  quantity: string;
}

interface QuoteContextValue {
  items: QuoteSelectionItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addProduct: (
    product: CatalogProduct,
    categoryName: string,
    subcategoryName?: string,
    quantity?: string
  ) => void;
  addCustomLine: (ref: string, designation: string, quantity?: string) => void;
  updateQuantity: (id: string, quantity: string) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
}

const STORAGE_KEY = 'eloydis_quote_selection_v1';

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteSelectionItem[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addProduct = useCallback(
    (
      product: CatalogProduct,
      categoryName: string,
      subcategoryName?: string,
      quantity = '1'
    ) => {
      const refLabel = product.ref?.trim() || 'Réf. à préciser';
      const specParts = [
        product.calibre ? `Cal. ${product.calibre}` : '',
        product.dimensions || '',
        product.volume || '',
        product.couleur || '',
        product.conditionnement || '',
      ].filter(Boolean);

      const designation =
        subcategoryName && product.name === subcategoryName
          ? product.name
          : subcategoryName
            ? `${product.name} (${subcategoryName})`
            : product.name;

      const compositeId = `${refLabel}::${designation}::${specParts.join('|')}`;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === compositeId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          const currentNum = parseInt(updated[existingIndex].quantity, 10);
          const addNum = parseInt(quantity, 10);
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity:
              !Number.isNaN(currentNum) && !Number.isNaN(addNum)
                ? String(currentNum + addNum)
                : updated[existingIndex].quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: compositeId,
            ref: refLabel,
            designation,
            conditionnement: specParts.join(' · ') || product.details || 'Standard',
            categoryName,
            quantity,
          },
        ];
      });
    },
    []
  );

  const addCustomLine = useCallback((ref: string, designation: string, quantity = '1') => {
    const id = `custom::${Date.now()}::${Math.random().toString(36).slice(2, 7)}`;
    setItems((prev) => [
      ...prev,
      {
        id,
        ref: ref.trim() || 'Sur demande',
        designation: designation.trim(),
        conditionnement: '',
        categoryName: 'Demande spécifique',
        quantity,
      },
    ]);
  }, []);

  const updateQuantity = useCallback((id: string, quantity: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addProduct,
        addCustomLine,
        updateQuantity,
        removeItem,
        clearItems,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteSelection() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuoteSelection must be used within QuoteProvider');
  }
  return ctx;
}
