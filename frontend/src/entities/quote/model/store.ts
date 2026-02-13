import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Quote, type QuoteItem, type TaxRate } from './types';

// ─── Pure calculation functions ─────────────────────────────────────────────

const calculateItemTotals = (item: Partial<QuoteItem>): Pick<QuoteItem, 'subtotal' | 'taxAmount' | 'total'> => {
    const subtotal = Number(item.quantity || 0) * Number(item.unitPrice || 0);
    const taxAmount = subtotal * (Number(item.taxRate || 0) / 100);
    return {
        subtotal,
        taxAmount,
        total: subtotal + taxAmount,
    };
};

const calculateTotals = (items: QuoteItem[]) => {
    const subtotalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);
    const totalTax = items.reduce((sum, item) => sum + item.taxAmount, 0);
    const totalAmount = items.reduce((sum, item) => sum + item.total, 0);
    return { subtotalAmount, totalTax, totalAmount };
};

// ─── Initial dummy data ─────────────────────────────────────────────────────

const getDefaultDate = (): string => {
    const d = new Date();
    d.setDate(d.getDate() + 15);
    return d.toISOString().split('T')[0];
};

const createDummyItem = (id: string, description: string, quantity: number, unitPrice: number, taxRate: TaxRate): QuoteItem => {
    const base = { id, description, quantity, unitPrice, taxRate, subtotal: 0, taxAmount: 0, total: 0 };
    return { ...base, ...calculateItemTotals(base) };
};

const dummyItems: QuoteItem[] = [
    createDummyItem(crypto.randomUUID(), 'Diseño de Interfaz UI/UX — Landing Page completa', 2, 1500, 21),
    createDummyItem(crypto.randomUUID(), 'Desarrollo Backend API — Node.js/Express', 1, 4500, 10.5),
    createDummyItem(crypto.randomUUID(), 'Consultoría Estratégica Digital — Paquete 10hs', 10, 120, 27),
];

const initialQuote: Quote = {
    quoteNumber: 'QT-2026-0042',
    clientName: 'Acme Solutions S.A.',
    clientEmail: 'contacto@acmesolutions.com',
    clientAddress: 'Av. Corrientes 1234, Piso 8, CABA',
    status: 'draft',
    items: dummyItems,
    ...calculateTotals(dummyItems),
    notes: 'Presupuesto válido por 15 días. Los precios incluyen impuestos detallados por línea. Forma de pago: 50% anticipo, 50% contra entrega.',
    validUntil: getDefaultDate(),
    templateId: 'modern',
    currency: 'USD',
};

// ─── Store ──────────────────────────────────────────────────────────────────

interface QuoteState {
    quote: Quote;
    addItem: () => void;
    removeItem: (id: string) => void;
    updateItem: (id: string, field: keyof QuoteItem, value: string | number) => void;
    updateQuoteInfo: <K extends keyof Omit<Quote, 'items' | 'subtotalAmount' | 'totalTax' | 'totalAmount' | 'id'>>(
        field: K,
        value: Quote[K]
    ) => void;
    reset: () => void;
}

export const useQuoteStore = create<QuoteState>()(
    persist(
        (set) => ({
            quote: initialQuote,

            addItem: () => set((state) => {
                const newItem: QuoteItem = {
                    id: crypto.randomUUID(),
                    description: '',
                    quantity: 1,
                    unitPrice: 0,
                    taxRate: 21,
                    subtotal: 0,
                    taxAmount: 0,
                    total: 0,
                };
                const newItems = [...state.quote.items, newItem];
                return {
                    quote: {
                        ...state.quote,
                        items: newItems,
                        ...calculateTotals(newItems),
                    }
                };
            }),

            removeItem: (id) => set((state) => {
                const newItems = state.quote.items.filter(i => i.id !== id);
                return {
                    quote: {
                        ...state.quote,
                        items: newItems,
                        ...calculateTotals(newItems),
                    }
                };
            }),

            updateItem: (id, field, value) => set((state) => {
                const newItems = state.quote.items.map(item => {
                    if (item.id !== id) return item;

                    const updatedItem = { ...item, [field]: value };

                    if (field === 'quantity' || field === 'unitPrice' || field === 'taxRate') {
                        const recalculated = calculateItemTotals(updatedItem);
                        return { ...updatedItem, ...recalculated };
                    }

                    return updatedItem;
                });

                return {
                    quote: {
                        ...state.quote,
                        items: newItems,
                        ...calculateTotals(newItems),
                    }
                };
            }),

            updateQuoteInfo: (field, value) => set((state) => ({
                quote: { ...state.quote, [field]: value }
            })),

            reset: () => set({ quote: initialQuote }),
        }),
        {
            name: 'quotesaas-quote',
            partialize: (state) => ({ quote: state.quote }),
        }
    )
);
