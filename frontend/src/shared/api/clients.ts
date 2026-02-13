import { api } from '../../shared/api';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface ClientResponse {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    address?: string;
    taxId?: string;
    notes?: string;
    quotesCount: number;
    totalAmount: number;
    createdAt: string;
}

export interface CreateClientRequest {
    name: string;
    email?: string;
    phone?: string;
    address?: string;
    taxId?: string;
    notes?: string;
}

// ─── API ────────────────────────────────────────────────────────────────────

export const clientsApi = {
    getAll: () =>
        api.get<ClientResponse[]>('/clients').then(r => r.data),

    getById: (id: string) =>
        api.get<ClientResponse>(`/clients/${id}`).then(r => r.data),

    create: (data: CreateClientRequest) =>
        api.post<ClientResponse>('/clients', data).then(r => r.data),

    update: (id: string, data: Partial<CreateClientRequest>) =>
        api.put<ClientResponse>(`/clients/${id}`, data).then(r => r.data),

    delete: (id: string) =>
        api.delete(`/clients/${id}`),
};
