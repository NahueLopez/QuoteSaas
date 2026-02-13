import { type Quote } from '../../../../entities/quote';
import { type Settings } from '../../../../entities/settings';

interface TemplateProps {
    quote: Quote;
    settings: Settings;
}

export const MinimalTemplate = ({ quote, settings }: TemplateProps) => {
    const brandColor = settings.primaryColor;

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <div className="bg-white text-slate-800 p-12 min-h-[800px] font-mono text-sm leading-relaxed flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-start mb-20">
                <div>
                    {settings.companyLogo ? (
                        <img src={settings.companyLogo} alt="Logo" className="h-8 grayscale opacity-80" />
                    ) : (
                        <div className="text-sm font-bold uppercase tracking-[0.3em]" style={{ color: brandColor }}>
                            {settings.companyName}
                        </div>
                    )}
                    <div className="mt-2 text-[10px] text-slate-400 space-y-0.5">
                        {settings.companyEmail && <p>{settings.companyEmail}</p>}
                        {settings.companyPhone && <p>{settings.companyPhone}</p>}
                    </div>
                </div>
                <div className="text-right">
                    <p className="uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-1">Presupuesto</p>
                    <p className="font-bold text-sm">{quote.quoteNumber}</p>
                    {quote.validUntil && (
                        <p className="text-[10px] text-slate-400 mt-1">{formatDate(quote.validUntil)}</p>
                    )}
                </div>
            </div>

            {/* Client */}
            <div className="mb-16">
                <p className="uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-4">Para</p>
                <h2 className="text-2xl font-light text-slate-800">{quote.clientName || '—'}</h2>
                <p className="text-slate-500 text-xs mt-1">{quote.clientEmail}</p>
                {quote.clientAddress && <p className="text-slate-400 text-xs">{quote.clientAddress}</p>}
            </div>

            {/* Items */}
            <div className="mb-12 flex-1">
                {/* Header row */}
                <div className="grid grid-cols-12 gap-2 pb-2 text-[10px] uppercase tracking-wider text-slate-400" style={{ borderBottom: `1px solid ${brandColor}40` }}>
                    <div className="col-span-6">Concepto</div>
                    <div className="col-span-1 text-center">Cant.</div>
                    <div className="col-span-2 text-right">Precio</div>
                    <div className="col-span-3 text-right">Total</div>
                </div>

                {quote.items.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 py-4 border-b border-dashed border-slate-200">
                        <div className="col-span-6">
                            <p className="text-sm">{item.description || '—'}</p>
                            {item.taxRate > 0 && (
                                <p className="text-[10px] text-slate-400 mt-0.5">IVA {item.taxRate}%</p>
                            )}
                        </div>
                        <div className="col-span-1 text-center text-slate-400 text-sm">
                            {item.quantity}
                        </div>
                        <div className="col-span-2 text-right text-slate-500 text-sm tabular-nums">
                            ${item.unitPrice.toFixed(2)}
                        </div>
                        <div className="col-span-3 text-right font-medium text-sm tabular-nums">
                            ${item.total.toFixed(2)}
                        </div>
                    </div>
                ))}

                {quote.items.length === 0 && (
                    <div className="py-16 text-center text-slate-400 italic">Sin ítems</div>
                )}
            </div>

            {/* Totals */}
            <div className="flex justify-end pt-6" style={{ borderTop: `2px solid ${brandColor}` }}>
                <div className="text-right w-64">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Subtotal</span>
                        <span className="tabular-nums">${quote.subtotalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 mb-3">
                        <span>Impuestos</span>
                        <span className="tabular-nums">${quote.totalTax.toFixed(2)}</span>
                    </div>
                    <p className="uppercase text-[10px] tracking-[0.3em] text-slate-400 mb-1">Total a pagar</p>
                    <p className="text-3xl font-light tabular-nums" style={{ color: brandColor }}>
                        ${quote.totalAmount.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Notes */}
            {quote.notes && (
                <div className="mt-12 pt-6 border-t border-slate-200">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2">Notas</p>
                    <p className="text-[11px] text-slate-400 leading-relaxed whitespace-pre-line">{quote.notes}</p>
                </div>
            )}
        </div>
    );
};
