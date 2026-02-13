import { type Quote } from '../../../../entities/quote';
import { type Settings } from '../../../../entities/settings';

interface TemplateProps {
    quote: Quote;
    settings: Settings;
}

export const ClassicTemplate = ({ quote, settings }: TemplateProps) => {
    const brandColor = settings.primaryColor;

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    return (
        <div className="bg-white text-slate-900 p-10 min-h-[800px] font-serif flex flex-col" style={{ fontSize: '13px' }}>
            {/* Header */}
            <div className="flex justify-between items-end pb-8 mb-8" style={{ borderBottom: `3px double ${brandColor}` }}>
                <div>
                    <h1 className="text-4xl font-bold uppercase tracking-wider" style={{ color: brandColor }}>
                        Presupuesto
                    </h1>
                    <p className="text-sm mt-2 font-sans text-slate-500">Nº {quote.quoteNumber}</p>
                    {quote.validUntil && (
                        <p className="text-xs font-sans text-slate-400 mt-1">Válido hasta: {formatDate(quote.validUntil)}</p>
                    )}
                </div>
                <div className="text-right">
                    {settings.companyLogo ? (
                        <img src={settings.companyLogo} alt="Logo" className="h-16 mb-2 ml-auto" />
                    ) : (
                        <div className="text-xl font-bold font-sans" style={{ color: brandColor }}>
                            {settings.companyName}
                        </div>
                    )}
                    <div className="text-xs text-slate-400 font-sans mt-1 space-y-0.5">
                        {settings.companyAddress && <p>{settings.companyAddress}</p>}
                        {settings.companyPhone && <p>{settings.companyPhone}</p>}
                        {settings.companyEmail && <p>{settings.companyEmail}</p>}
                    </div>
                </div>
            </div>

            {/* Client Info */}
            <div className="mb-10 grid grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xs font-bold uppercase mb-2 pb-1 font-sans" style={{ borderBottom: `1px solid ${brandColor}`, display: 'inline-block', color: brandColor }}>
                        Cliente
                    </h3>
                    <p className="font-bold text-lg mt-2">{quote.clientName || 'Nombre del Cliente'}</p>
                    <p className="text-sm text-slate-600">{quote.clientEmail}</p>
                    {quote.clientAddress && <p className="text-sm text-slate-500">{quote.clientAddress}</p>}
                </div>
            </div>

            {/* Items table */}
            <table className="w-full mb-8 font-sans flex-1">
                <thead>
                    <tr style={{ backgroundColor: `${brandColor}10`, borderTop: `2px solid ${brandColor}`, borderBottom: `2px solid ${brandColor}` }}>
                        <th className="text-left py-3 px-4 uppercase text-xs font-bold">Descripción</th>
                        <th className="text-center py-3 px-3 uppercase text-xs font-bold w-16">Cant.</th>
                        <th className="text-right py-3 px-3 uppercase text-xs font-bold w-24">Precio</th>
                        <th className="text-center py-3 px-3 uppercase text-xs font-bold w-16">IVA</th>
                        <th className="text-right py-3 px-4 uppercase text-xs font-bold w-28">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {quote.items.map((item) => (
                        <tr key={item.id} className="border-b border-slate-200">
                            <td className="py-3 px-4 text-sm">{item.description || '—'}</td>
                            <td className="py-3 px-3 text-center text-sm">{item.quantity}</td>
                            <td className="py-3 px-3 text-right text-sm tabular-nums">${item.unitPrice.toFixed(2)}</td>
                            <td className="py-3 px-3 text-center text-xs text-slate-400">{item.taxRate}%</td>
                            <td className="py-3 px-4 text-right text-sm font-bold tabular-nums">${item.total.toFixed(2)}</td>
                        </tr>
                    ))}
                    {quote.items.length === 0 && (
                        <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-400 italic text-sm">
                                Sin ítems
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end font-sans">
                <div className="w-72 border-2 p-4" style={{ borderColor: brandColor }}>
                    <div className="flex justify-between text-sm text-slate-500 mb-1">
                        <span>Subtotal</span>
                        <span className="tabular-nums">${quote.subtotalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-500 mb-2">
                        <span>Impuestos</span>
                        <span className="tabular-nums">${quote.totalTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2" style={{ borderTop: `2px solid ${brandColor}` }}>
                        <span className="font-bold text-lg uppercase">Total</span>
                        <span className="font-bold text-xl" style={{ color: brandColor }}>${quote.totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* Notes */}
            {quote.notes && (
                <div className="mt-8 font-sans">
                    <h4 className="text-xs font-bold uppercase mb-2" style={{ color: brandColor }}>Condiciones</h4>
                    <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line border-l-2 pl-3" style={{ borderColor: brandColor }}>
                        {quote.notes}
                    </p>
                </div>
            )}

            {/* Footer */}
            <div className="mt-auto pt-6 text-center text-[10px] text-slate-400 font-sans" style={{ borderTop: `1px solid ${brandColor}30` }}>
                {settings.companyName} · {settings.companyWebsite}
            </div>
        </div>
    );
};
