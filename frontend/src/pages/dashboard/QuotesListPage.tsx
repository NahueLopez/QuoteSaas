import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FileText, Plus, Search, Filter, MoreHorizontal,
    Clock, CheckCircle2, XCircle, Send, Loader2,
} from 'lucide-react';
import { cn } from '../../shared/lib/cn';
import { quotesApi, type QuoteListItem } from '../../shared/api/quotes';

// ─── Status config ──────────────────────────────────────────────────────────

const statusConfig: Record<string, { label: string; icon: typeof Clock; className: string }> = {
    draft: { label: 'Borrador', icon: FileText, className: 'text-text-secondary bg-surface-hover' },
    sent: { label: 'Enviado', icon: Send, className: 'text-brand-400 bg-brand-500/10' },
    viewed: { label: 'Visto', icon: FileText, className: 'text-cyan-400 bg-cyan-500/10' },
    accepted: { label: 'Aceptado', icon: CheckCircle2, className: 'text-success bg-success/10' },
    rejected: { label: 'Rechazado', icon: XCircle, className: 'text-danger bg-danger/10' },
    expired: { label: 'Expirado', icon: Clock, className: 'text-warning bg-warning/10' },
};

const fallbackStatus = { label: 'Pendiente', icon: Clock, className: 'text-warning bg-warning/10' };

const filterOptions = ['Todos', 'Borrador', 'Enviado', 'Aceptado', 'Rechazado'] as const;

// ─── Quotes List Page ───────────────────────────────────────────────────────

export const QuotesListPage = () => {
    const [quotes, setQuotes] = useState<QuoteListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeFilter, setActiveFilter] = useState<string>('Todos');
    const navigate = useNavigate();

    useEffect(() => {
        quotesApi.getAll()
            .then(setQuotes)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filteredQuotes = quotes.filter((q) => {
        const matchSearch = (q.clientName || '').toLowerCase().includes(search.toLowerCase()) ||
            q.quoteNumber.toLowerCase().includes(search.toLowerCase());
        const matchFilter = activeFilter === 'Todos' ||
            (statusConfig[q.status]?.label === activeFilter);
        return matchSearch && matchFilter;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-6 h-6 animate-spin text-brand-400" />
            </div>
        );
    }

    return (
        <div className="max-w-6xl space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight">Presupuestos</h1>
                    <p className="text-sm text-text-secondary mt-1">{quotes.length} presupuestos en total</p>
                </div>
                <Link
                    to="/dashboard/create"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all"
                >
                    <Plus className="w-4 h-4" />
                    Nuevo
                </Link>
            </div>

            {/* Search + Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/40" />
                    <input
                        type="text"
                        placeholder="Buscar por cliente o número..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-surface-card text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                    />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                    <Filter className="w-4 h-4 text-text-secondary/40 flex-shrink-0" />
                    {filterOptions.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                'px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap',
                                activeFilter === filter
                                    ? 'bg-brand-600/15 text-brand-400'
                                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-border/50 bg-surface-card/30 backdrop-blur-sm overflow-hidden">
                {/* Table header */}
                <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-3 border-b border-border/30 text-[11px] font-bold uppercase tracking-wider text-text-secondary/60">
                    <div className="col-span-4">Cliente</div>
                    <div className="col-span-2">Número</div>
                    <div className="col-span-2">Fecha</div>
                    <div className="col-span-2 text-right">Monto</div>
                    <div className="col-span-1">Estado</div>
                    <div className="col-span-1" />
                </div>

                {/* Rows */}
                <div className="divide-y divide-border/20">
                    {filteredQuotes.map((quote) => {
                        const status = statusConfig[quote.status] || fallbackStatus;
                        const StatusIcon = status.icon;
                        return (
                            <div
                                key={quote.id}
                                onClick={() => navigate(`/dashboard/quotes/${quote.id}`)}
                                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-6 py-4 hover:bg-surface-hover/50 transition-colors cursor-pointer items-center"
                            >
                                <div className="sm:col-span-4 font-semibold text-sm">{quote.clientName || 'Sin cliente'}</div>
                                <div className="sm:col-span-2 text-xs text-text-secondary font-mono">{quote.quoteNumber}</div>
                                <div className="sm:col-span-2 text-xs text-text-secondary">{new Date(quote.createdAt).toLocaleDateString()}</div>
                                <div className="sm:col-span-2 text-right text-sm font-bold tabular-nums">
                                    ${quote.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </div>
                                <div className="sm:col-span-1">
                                    <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${status.className}`}>
                                        <StatusIcon className="w-3 h-3" />
                                        <span className="hidden lg:inline">{status.label}</span>
                                    </div>
                                </div>
                                <div className="sm:col-span-1 flex justify-end">
                                    <button className="p-1.5 rounded-lg text-text-secondary/40 hover:text-text-primary hover:bg-surface-hover transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                    {filteredQuotes.length === 0 && (
                        <div className="px-6 py-16 text-center text-text-secondary">
                            <FileText className="w-8 h-8 mx-auto mb-3 opacity-30" />
                            <p className="text-sm">No se encontraron presupuestos</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
