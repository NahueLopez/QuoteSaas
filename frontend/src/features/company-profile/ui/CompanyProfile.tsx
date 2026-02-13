import { Upload, Building2, Palette, Globe, Phone, Mail, MapPin } from 'lucide-react';
import { useSettingsStore } from '../../../entities/settings';
import { fileToBase64 } from '../../../shared/lib/file';
import { Button, Card, Input } from '../../../shared/ui';

export const CompanyProfile = () => {
    const { settings, updateSettings } = useSettingsStore();

    const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const base64 = await fileToBase64(file);
                updateSettings('companyLogo', base64);
            } catch (error) {
                console.error('Error processing logo:', error);
            }
        }
    };

    return (
        <Card className="mb-6 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-brand-600/10 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-brand-400" />
                </div>
                <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider">Tu Marca</h3>
            </div>

            {/* Logo + Company Name row */}
            <div className="flex gap-4 items-start mb-4">
                <div className="flex-1">
                    <Input
                        label="Nombre de tu Empresa"
                        placeholder="Ej: Acme Corp"
                        value={settings.companyName}
                        onChange={(e) => updateSettings('companyName', e.target.value)}
                    />
                </div>
                <div className="w-1/3">
                    <label className="mb-1 block text-sm font-medium text-text-secondary">Logo</label>
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            onChange={handleLogoChange}
                        />
                        <Button variant="secondary" className="w-full justify-between px-3">
                            <span className="truncate text-xs">
                                {settings.companyLogo ? 'Cambiar' : 'Subir'}
                            </span>
                            <Upload className="w-4 h-4 ml-2 flex-shrink-0" />
                        </Button>
                    </div>
                    {settings.companyLogo && (
                        <div className="mt-2 flex justify-center p-2 bg-white rounded-lg border border-border">
                            <img src={settings.companyLogo} alt="Preview" className="h-8 object-contain" />
                        </div>
                    )}
                </div>
            </div>

            {/* Contact info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div className="relative">
                    <Input
                        label="Email"
                        placeholder="contacto@tuempresa.com"
                        value={settings.companyEmail}
                        onChange={(e) => updateSettings('companyEmail', e.target.value)}
                    />
                    <Mail className="absolute right-3 top-[34px] w-3.5 h-3.5 text-text-secondary/40 pointer-events-none" />
                </div>
                <div className="relative">
                    <Input
                        label="Teléfono"
                        placeholder="+54 11 1234-5678"
                        value={settings.companyPhone}
                        onChange={(e) => updateSettings('companyPhone', e.target.value)}
                    />
                    <Phone className="absolute right-3 top-[34px] w-3.5 h-3.5 text-text-secondary/40 pointer-events-none" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div className="relative">
                    <Input
                        label="Dirección"
                        placeholder="Av. Siempre Viva 742"
                        value={settings.companyAddress}
                        onChange={(e) => updateSettings('companyAddress', e.target.value)}
                    />
                    <MapPin className="absolute right-3 top-[34px] w-3.5 h-3.5 text-text-secondary/40 pointer-events-none" />
                </div>
                <div className="relative">
                    <Input
                        label="Sitio Web"
                        placeholder="www.tuempresa.com"
                        value={settings.companyWebsite}
                        onChange={(e) => updateSettings('companyWebsite', e.target.value)}
                    />
                    <Globe className="absolute right-3 top-[34px] w-3.5 h-3.5 text-text-secondary/40 pointer-events-none" />
                </div>
            </div>

            {/* Brand Color Picker */}
            <div className="flex items-end gap-3 pt-3 border-t border-border">
                <div className="flex items-center gap-3 flex-1">
                    <div className="flex items-center gap-2">
                        <Palette className="w-4 h-4 text-text-secondary" />
                        <label className="text-sm font-medium text-text-secondary">Color de Marca</label>
                    </div>
                    <div className="relative">
                        <input
                            type="color"
                            value={settings.primaryColor}
                            onChange={(e) => updateSettings('primaryColor', e.target.value)}
                            className="w-10 h-10 rounded-lg cursor-pointer border-2 border-border hover:border-brand-500/50 transition-all bg-transparent"
                        />
                    </div>
                    <span className="text-xs text-text-secondary font-mono">{settings.primaryColor}</span>
                </div>
                <div className="flex gap-1">
                    {['#6366f1', '#0891b2', '#059669', '#dc2626', '#d946ef', '#f59e0b'].map((color) => (
                        <button
                            key={color}
                            onClick={() => updateSettings('primaryColor', color)}
                            className="w-6 h-6 rounded-full border-2 transition-all hover:scale-110"
                            style={{
                                backgroundColor: color,
                                borderColor: settings.primaryColor === color ? '#fff' : 'transparent',
                            }}
                            title={color}
                        />
                    ))}
                </div>
            </div>
        </Card>
    );
};
