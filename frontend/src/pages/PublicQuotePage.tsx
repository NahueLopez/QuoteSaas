import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Zap, CheckCircle2, Loader2, AlertCircle, FileText } from 'lucide-react';
import { quotesApi, type QuoteResponse } from '../shared/api/quotes';
import { useSettingsStore } from '../entities/settings';
import { ClassicTemplate } from '../widgets/quote-preview/ui/templates/ClassicTemplate';
import { MinimalTemplate } from '../widgets/quote-preview/ui/templates/MinimalTemplate';
import { ModernTemplate } from '../widgets/quote-preview/ui/templates/ModernTemplate';
import type { Quote, TemplateId } from '../entities/quote/model/types';

/** Map API response → Quote shape expected by the templates */
function toTemplateQuote(q: QuoteResponse): Quote {
    return {
        id: q.id,
        quoteNumber: q.quoteNumber,
        clientName: q.clientName || '',
        clientEmail: q.clientEmail || '',
        clientAddress: '',
        status: q.status as Quote['status'],
        items: q.items.map(i => ({
            id: i.id || crypto.randomUUID(),
            description: i.description,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            taxRate: (i.taxRate as Quote['items'][0]['taxRate']) || 0,
            subtotal: i.subtotal,
            taxAmount: i.taxAmount,
            total: i.total,
        })),
        subtotalAmount: q.subtotalAmount,
        totalTax: q.totalTax,
        totalAmount: q.totalAmount,
        notes: q.notes || '',
        validUntil: q.validUntil || '',
        templateId: (q.templateId as TemplateId) || 'modern',
        currency: q.currency,
    };
}

export const PublicQuotePage = () => {
    const { token } = useParams<{ token: string }>();
    const [quote, setQuote] = useState<QuoteResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [accepting, setAccepting] = useState(false);
    const [accepted, setAccepted] = useState(false);
    const settings = useSettingsStore((s) => s.settings);

    useEffect(() => {
        if (!token) return;
        quotesApi.getPublic(token)
            .then((data) => {
                setQuote(data);
                if (data.status === 'accepted') setAccepted(true);
            })
            .catch(() => setError('Presupuesto no encontrado o expirado'))
            .finally(() => setLoading(false));
    }, [token]);

    const handleAccept = async () => {
        if (!token) return;
        setAccepting(true);
        try {
            await quotesApi.acceptPublic(token);
            setAccepted(true);
        } catch {
            setError('Error al aceptar el presupuesto');
        } finally {
            setAccepting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-surface">
                <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
            </div>
        );
    }

    if (error || !quote) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-surface px-4">
                <div className="text-center space-y-4">
                    <AlertCircle className="w-12 h-12 text-danger mx-auto" />
                    <h1 className="text-xl font-bold text-text-primary">{error || 'Presupuesto no encontrado'}</h1>
                    <p className="text-sm text-text-secondary max-w-md">
                        El link puede haber expirado o ser incorrecto. Contactá a quien te lo envió.
                    </p>
                    <Link to="/" className="inline-block text-sm text-brand-400 hover:text-brand-300 font-semibold">
                        ← Ir al inicio
                    </Link>
                </div>
            </div>
        );
    }

    const templateQuote = toTemplateQuote(quote);

    const renderTemplate = () => {
        const props = { quote: templateQuote, settings };
        switch (templateQuote.templateId) {
            case 'classic': return <ClassicTemplate {...props} />;
            case 'minimal': return <MinimalTemplate {...props} />;
            case 'modern':
            default: return <ModernTemplate {...props} />;
        }
    };

    return (
        <div className="min-h-screen bg-surface">
            {/* Header */}
            <header className="border-b border-border/50 glass sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white shadow-md">
                            <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold tracking-tight">QuoteSaaS</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-secondary/60">
                        <FileText className="w-3.5 h-3.5" />
                        Presupuesto {quote.quoteNumber}
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 space-y-6">
                {/* Status / Accept Banner */}
                {accepted ? (
                    <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-success/20 bg-success/5">
                        <CheckCircle2 className="w-6 h-6 text-success flex-shrink-0" />
                        <div>
                            <p className="text-sm font-bold text-success">Presupuesto Aceptado</p>
                            <p className="text-xs text-text-secondary">Gracias por confirmar. El profesional recibirá la notificación.</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 py-4 rounded-xl border border-brand-500/20 bg-brand-500/5">
                        <div>
                            <p className="text-sm font-semibold text-text-primary">
                                Presupuesto de <span className="text-brand-400">{quote.quoteNumber}</span>
                            </p>
                            <p className="text-xs text-text-secondary mt-0.5">
                                Total: <span className="font-bold">${quote.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                                {quote.validUntil && ` · Válido hasta ${new Date(quote.validUntil).toLocaleDateString()}`}
                            </p>
                        </div>
                        <button
                            onClick={handleAccept}
                            disabled={accepting}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold bg-success text-white hover:bg-success/90 shadow-md shadow-success/20 transition-all disabled:opacity-50"
                        >
                            {accepting ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <CheckCircle2 className="w-4 h-4" />
                            )}
                            Aceptar Presupuesto
                        </button>
                    </div>
                )}

                {/* Quote Template Render */}
                {renderTemplate()}

                {/* Footer */}
                <div className="text-center text-xs text-text-secondary/40 py-6">
                    Generado con <Link to="/" className="text-brand-400 hover:text-brand-300">QuoteSaaS</Link>
                </div>
            </main>
        </div>
    );
};
