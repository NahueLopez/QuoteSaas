import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../../shared/api';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface AuthUser {
    email: string;
    fullName: string;
    token: string;
    expiresAt: string;
}

interface AuthState {
    user: AuthUser | null;
    isLoading: boolean;
    error: string | null;

    login: (email: string, password: string) => Promise<void>;
    register: (fullName: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

// ─── Store ──────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            error: null,

            login: async (email, password) => {
                set({ isLoading: true, error: null });
                try {
                    const { data } = await api.post<AuthUser>('/auth/login', { email, password });
                    localStorage.setItem('quotesaas-token', data.token);
                    set({ user: data, isLoading: false });
                } catch (err: any) {
                    const message = err.response?.data?.error || 'Error al iniciar sesión';
                    set({ error: message, isLoading: false });
                    throw new Error(message);
                }
            },

            register: async (fullName, email, password) => {
                set({ isLoading: true, error: null });
                try {
                    const { data } = await api.post<AuthUser>('/auth/register', { fullName, email, password });
                    localStorage.setItem('quotesaas-token', data.token);
                    set({ user: data, isLoading: false });
                } catch (err: any) {
                    const message = err.response?.data?.error || 'Error al crear la cuenta';
                    set({ error: message, isLoading: false });
                    throw new Error(message);
                }
            },

            logout: () => {
                localStorage.removeItem('quotesaas-token');
                set({ user: null, error: null });
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'quotesaas-auth',
            partialize: (state) => ({ user: state.user }),
        }
    )
);
