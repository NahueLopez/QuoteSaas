import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import {
    ArrowLeft, Printer, Share2, Copy, Check,
    Clock, CheckCircle2, XCircle, Send, FileText, Loader2, ExternalLink,
} from 'lucide-react';
import { quotesApi, type QuoteResponse } from '../../shared/api/quotes';
import { useSettingsStore } from '../../entities/settings';
import { ClassicTemplate } from '../../widgets/quote-preview/ui/templates/ClassicTemplate';
import { MinimalTemplate } from '../../widgets/quote-preview/ui/templates/MinimalTemplate';
import { ModernTemplate } from '../../widgets/quote-preview/ui/templates/ModernTemplate';
import type { Quote, TemplateId } from '../../entities/quote/model/types';

// ─── Status config ──────────────────────────────────────────────────────────

const statusConfig: Record<string, { label: string; icon: typeof Clock; className: string }> = {
    accepted: { label: 'Aceptado', icon: CheckCircle2, className: 'text-success bg-success/10 border-success/20' },
    viewed: { label: 'Visto', icon: FileText, className: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
    sent: { label: 'Enviado', icon: Send, className: 'text-brand-400 bg-brand-500/10 border-brand-500/20' },
    draft: { label: 'Borrador', icon: FileText, className: 'text-text-secondary bg-surface-hover border-border' },
    rejected: { label: 'Rechazado', icon: XCircle, className: 'text-danger bg-danger/10 border-danger/20' },
    expired: { label: 'Expirado', icon: Clock, className: 'text-warning bg-warning/10 border-warning/20' },
};

// ─── Helpers ────────────────────────────────────────────────────────────────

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

// ─── Print CSS ──────────────────────────────────────────────────────────────

const PRINT_PAGE_STYLE = `
    @page { size: A4; margin: 0mm; }
    @media print {
        :root {
            color-scheme: light !important;
            --color-surface: #ffffff !important;
            --color-surface-card: #ffffff !important;
            --color-text-primary: #1e293b !important;
            --color-text-secondary: #64748b !important;
            --color-border: #e2e8f0 !important;
        }
        html, body {
            background: white !important;
            color: #1e293b !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        .no-print, [data-no-print] { display: none !important; }
    }
`;

// ─── Component ──────────────────────────────────────────────────────────────

export const QuoteDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [quote, setQuote] = useState<QuoteResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [sharing, setSharing] = useState(false);
    const [copied, setCopied] = useState(false);
    const [publicUrl, setPublicUrl] = useState<string | null>(null);
    const settings = useSettingsStore((s) => s.settings);
    const contentRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `Presupuesto-${quote?.quoteNumber || 'detalle'}`,
        pageStyle: PRINT_PAGE_STYLE,
    });

    useEffect(() => {
        if (!id) return;
        quotesApi.getById(id)
            .then(setQuote)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    const handleShare = async () => {
        if (!id) return;
        setSharing(true);
        try {
            const { token } = await quotesApi.share(id);
            const url = `${window.location.origin}/quote/${token}`;
            setPublicUrl(url);
        } catch (e) {
            console.error('Share error', e);
        } finally {
            setSharing(false);
        }
    };

    const handleCopy = async () => {
        if (!publicUrl) return;
        await navigator.clipboard.writeText(publicUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-6 h-6 animate-spin text-brand-400" />
            </div>
        );
    }

    if (!quote) {
        return (
            <div className="text-center py-16 text-text-secondary">
                <p>Presupuesto no encontrado</p>
                <Link to="/dashboard/quotes" className="text-brand-400 text-sm mt-2 inline-block">← Volver</Link>
            </div>
        );
    }

    const status = statusConfig[quote.status] || statusConfig.draft;
    const StatusIcon = status.icon;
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
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link
                        to="/dashboard/quotes"
                        className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-xl font-extrabold tracking-tight">
                            {quote.clientName || 'Sin cliente'}
                        </h1>
                        <p className="text-xs text-text-secondary font-mono">{quote.quoteNumber}</p>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.className}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {status.label}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleShare}
                        disabled={sharing}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface-card hover:bg-surface-hover transition-colors disabled:opacity-50"
                    >
                        {sharing ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Share2 className="w-4 h-4" />
                        )}
                        Compartir
                    </button>
                    <button
                        onClick={() => handlePrint()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface-card hover:bg-surface-hover transition-colors"
                    >
                        <Printer className="w-4 h-4" />
                        Imprimir
                    </button>
                </div>
            </div>

            {/* Share Link Banner */}
            {publicUrl && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-brand-500/20 bg-brand-500/5">
                    <ExternalLink className="w-4 h-4 text-brand-400 flex-shrink-0" />
                    <input
                        readOnly
                        value={publicUrl}
                        className="flex-1 text-sm bg-transparent text-text-primary outline-none font-mono"
                    />
                    <button
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-all"
                    >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copiado' : 'Copiar'}
                    </button>
                </div>
            )}

            {/* Info Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 no-print">
                <div className="p-4 rounded-xl border border-border/50 bg-surface-card/30">
                    <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">Total</p>
                    <p className="text-lg font-extrabold tabular-nums">${quote.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-surface-card/30">
                    <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">Ítems</p>
                    <p className="text-lg font-extrabold">{quote.items.length}</p>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-surface-card/30">
                    <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">Creado</p>
                    <p className="text-sm font-semibold">{new Date(quote.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-surface-card/30">
                    <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">Válido hasta</p>
                    <p className="text-sm font-semibold">{quote.validUntil ? new Date(quote.validUntil).toLocaleDateString() : '—'}</p>
                </div>
            </div>

            {/* Preview (same templates used for PDF) */}
            <div ref={contentRef}>
                {renderTemplate()}
            </div>
        </div>
    );
};
