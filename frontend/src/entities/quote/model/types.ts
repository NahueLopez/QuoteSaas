export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';

export type TaxRate = 0 | 10.5 | 21 | 27;

export type TemplateId = 'modern' | 'classic' | 'minimal';

export interface QuoteItem {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    taxRate: TaxRate;
    subtotal: number;
    taxAmount: number;
    total: number;
}

export interface Quote {
    id?: string;
    quoteNumber: string;
    clientName: string;
    clientEmail: string;
    clientAddress: string;
    status: QuoteStatus;
    items: QuoteItem[];
    subtotalAmount: number;
    totalTax: number;
    totalAmount: number;
    notes: string;
    validUntil: string;
    templateId: TemplateId;
    currency: string;
}

// ─── Shared Template Contract ──────────────────────────────────────────────
// Used by ModernTemplate, ClassicTemplate, MinimalTemplate.
// Defined here (entity layer) so templates only import from entities.

export interface TemplateProps {
    quote: Quote;
    settings: import('../../settings/model/types').Settings;
}
