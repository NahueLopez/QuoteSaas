import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Settings } from './types';

interface SettingsState {
    settings: Settings;
    updateSettings: <K extends keyof Settings>(field: K, value: Settings[K]) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            settings: {
                companyName: 'Acme Solutions',
                companyLogo: null,
                companyEmail: 'hola@acmesolutions.com',
                companyPhone: '+54 11 5555-1234',
                companyAddress: 'Av. del Libertador 4700, CABA',
                companyWebsite: 'www.acmesolutions.com',
                primaryColor: '#6366f1',
            },
            updateSettings: (field, value) => set((state) => ({
                settings: { ...state.settings, [field]: value }
            })),
        }),
        {
            name: 'quotesaas-settings',
            partialize: (state) => ({ settings: state.settings }),
        }
    )
);
