import { api } from '../../shared/api';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface QuoteItemDto {
    id?: string;
    description: string;
    quantity: number;
    unitPrice: number;
    taxRate: number;
    subtotal: number;
    taxAmount: number;
    total: number;
    sortOrder: number;
}

export interface CreateQuoteRequest {
    quoteNumber: string;
    clientName?: string;
    clientId?: string;
    templateId: string;
    currency: string;
    notes?: string;
    validUntil?: string;
    items: QuoteItemDto[];
}

export interface QuoteResponse {
    id: string;
    quoteNumber: string;
    status: string;
    templateId: string;
    currency: string;
    notes?: string;
    validUntil?: string;
    subtotalAmount: number;
    totalTax: number;
    totalAmount: number;
    publicToken?: string;
    viewedAt?: string;
    acceptedAt?: string;
    clientName?: string;
    clientEmail?: string;
    clientId?: string;
    createdAt: string;
    updatedAt?: string;
    items: QuoteItemDto[];
}

export interface QuoteListItem {
    id: string;
    quoteNumber: string;
    status: string;
    totalAmount: number;
    currency: string;
    clientName?: string;
    createdAt: string;
}

// ─── API ────────────────────────────────────────────────────────────────────

export const quotesApi = {
    getAll: () =>
        api.get<QuoteListItem[]>('/quotes').then(r => r.data),

    getById: (id: string) =>
        api.get<QuoteResponse>(`/quotes/${id}`).then(r => r.data),

    create: (data: CreateQuoteRequest) =>
        api.post<QuoteResponse>('/quotes', data).then(r => r.data),

    update: (id: string, data: Partial<CreateQuoteRequest> & { status?: string }) =>
        api.put<QuoteResponse>(`/quotes/${id}`, data).then(r => r.data),

    delete: (id: string) =>
        api.delete(`/quotes/${id}`),

    share: (id: string) =>
        api.post<{ token: string; url: string }>(`/quotes/${id}/share`).then(r => r.data),

    getPublic: (token: string) =>
        api.get<QuoteResponse>(`/quotes/public/${token}`).then(r => r.data),

    acceptPublic: (token: string) =>
        api.post(`/quotes/public/${token}/accept`),
};
