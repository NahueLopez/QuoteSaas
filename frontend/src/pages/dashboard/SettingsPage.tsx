import { Building2, Palette, CreditCard, Bell } from 'lucide-react';

// ─── Settings Page ──────────────────────────────────────────────────────────

export const SettingsPage = () => {
    return (
        <div className="max-w-3xl space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-extrabold tracking-tight">Configuración</h1>
                <p className="text-sm text-text-secondary mt-1">Administrá tu cuenta y preferencias</p>
            </div>

            {/* Settings Sections */}
            <div className="space-y-4">
                {[
                    {
                        icon: Building2,
                        label: 'Datos de la Empresa',
                        description: 'Nombre, logo, dirección y datos de contacto que aparecen en tus presupuestos.',
                        action: 'Editar',
                    },
                    {
                        icon: Palette,
                        label: 'Apariencia',
                        description: 'Color de marca, plantilla por defecto y personalización visual.',
                        action: 'Personalizar',
                    },
                    {
                        icon: CreditCard,
                        label: 'Suscripción y Facturación',
                        description: 'Plan actual, historial de pagos y métodos de pago.',
                        action: 'Gestionar',
                    },
                    {
                        icon: Bell,
                        label: 'Notificaciones',
                        description: 'Configurá alertas por email cuando un cliente vea o acepte un presupuesto.',
                        action: 'Configurar',
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="flex items-center justify-between p-5 rounded-xl border border-border/50 bg-surface-card/30 backdrop-blur-sm hover:border-brand-500/30 transition-all cursor-pointer group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center group-hover:bg-brand-500/10 transition-colors">
                                <item.icon className="w-5 h-5 text-text-secondary group-hover:text-brand-400 transition-colors" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold">{item.label}</h3>
                                <p className="text-xs text-text-secondary mt-0.5">{item.description}</p>
                            </div>
                        </div>
                        <span className="text-xs text-brand-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.action} →
                        </span>
                    </div>
                ))}
            </div>

            {/* Danger Zone */}
            <div className="pt-6 border-t border-border/30">
                <h3 className="text-xs font-semibold text-danger uppercase tracking-wider mb-3">Zona de peligro</h3>
                <div className="p-5 rounded-xl border border-danger/20 bg-danger/5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold">Eliminar cuenta</p>
                            <p className="text-xs text-text-secondary mt-0.5">
                                Se borrarán permanentemente todos tus datos, presupuestos y clientes.
                            </p>
                        </div>
                        <button className="px-4 py-2 rounded-lg text-xs font-semibold border border-danger/30 text-danger hover:bg-danger/10 transition-colors">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
