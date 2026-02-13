import { type Quote } from '../../../../entities/quote';
import { type Settings } from '../../../../entities/settings';

interface TemplateProps {
    quote: Quote;
    settings: Settings;
}

export const ModernTemplate = ({ quote, settings }: TemplateProps) => {
    const brandColor = settings.primaryColor;

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    return (
        <div className="bg-white text-slate-800 font-sans min-h-[800px] flex flex-col" style={{ fontSize: '13px' }}>
            {/* Header bar */}
            <div className="h-2 w-full" style={{ backgroundColor: brandColor }} />

            <div className="p-8 flex-1">
                {/* Top: Company + Quote Info */}
                <div className="flex justify-between items-start mb-10">
                    <div>
                        {settings.companyLogo ? (
                            <img src={settings.companyLogo} alt="Logo" className="h-12 mb-2" />
                        ) : (
                            <div className="text-2xl font-extrabold" style={{ color: brandColor }}>
                                {settings.companyName}
                            </div>
                        )}
                        {settings.companyLogo && (
                            <div className="text-sm font-semibold text-slate-600">{settings.companyName}</div>
                        )}
                        <div className="mt-1 text-xs text-slate-400 space-y-0.5">
                            {settings.companyEmail && <p>{settings.companyEmail}</p>}
                            {settings.companyPhone && <p>{settings.companyPhone}</p>}
                            {settings.companyAddress && <p>{settings.companyAddress}</p>}
                        </div>
                    </div>
                    <div className="text-right">
                        <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: brandColor }}>
                            PRESUPUESTO
                        </h1>
                        <p className="text-sm text-slate-500 mt-1 font-mono">#{quote.quoteNumber}</p>
                        {quote.validUntil && (
                            <p className="text-xs text-slate-400 mt-1">Válido hasta: {formatDate(quote.validUntil)}</p>
                        )}
                    </div>
                </div>

                {/* Client block */}
                <div className="mb-8 p-5 rounded-xl" style={{ backgroundColor: `${brandColor}08` }}>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: brandColor }}>
                        Facturar a
                    </h3>
                    <p className="text-base font-semibold text-slate-800">
                        {quote.clientName || 'Nombre del Cliente'}
                    </p>
                    <p className="text-sm text-slate-500">{quote.clientEmail || 'email@cliente.com'}</p>
                    {quote.clientAddress && (
                        <p className="text-sm text-slate-400">{quote.clientAddress}</p>
                    )}
                </div>

                {/* Table */}
                <table className="w-full mb-8">
                    <thead>
                        <tr style={{ borderBottom: `2px solid ${brandColor}` }}>
                            <th className="text-left py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Descripción</th>
                            <th className="text-center py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-16">Cant.</th>
                            <th className="text-right py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-24">Precio</th>
                            <th className="text-center py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-16">IVA</th>
                            <th className="text-right py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-28">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {quote.items.map((item, i) => (
                            <tr key={item.id} className={i % 2 === 0 ? 'bg-slate-50/50' : ''}>
                                <td className="py-3 px-1 text-sm text-slate-700">{item.description || 'Ítem sin descripción'}</td>
                                <td className="py-3 text-center text-sm text-slate-600">{item.quantity}</td>
                                <td className="py-3 text-right text-sm text-slate-600 tabular-nums">${item.unitPrice.toFixed(2)}</td>
                                <td className="py-3 text-center text-xs text-slate-400">{item.taxRate}%</td>
                                <td className="py-3 text-right text-sm font-semibold text-slate-800 tabular-nums">${item.total.toFixed(2)}</td>
                            </tr>
                        ))}
                        {quote.items.length === 0 && (
                            <tr>
                                <td colSpan={5} className="py-12 text-center text-slate-400 italic text-sm">
                                    Agrega ítems para visualizar el detalle
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="w-72">
                        <div className="flex justify-between py-1.5 text-sm text-slate-500 border-t border-slate-100">
                            <span>Subtotal</span>
                            <span className="tabular-nums">${quote.subtotalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between py-1.5 text-sm text-slate-500">
                            <span>Impuestos</span>
                            <span className="tabular-nums">${quote.totalTax.toFixed(2)}</span>
                        </div>
                        <div
                            className="flex justify-between py-3 text-lg font-extrabold mt-2 rounded-lg px-3"
                            style={{ backgroundColor: brandColor, color: 'white' }}
                        >
                            <span>Total</span>
                            <span className="tabular-nums">${quote.totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                {quote.notes && (
                    <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Notas</h4>
                        <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line">{quote.notes}</p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="px-8 py-4 text-center text-[10px] text-slate-400 border-t border-slate-100 mt-auto">
                {settings.companyName} · {settings.companyEmail} · {settings.companyWebsite}
            </div>
        </div>
    );
};
