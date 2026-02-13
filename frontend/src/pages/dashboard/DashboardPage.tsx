import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FileText, Users, TrendingUp, Plus,
    ArrowUpRight, Clock, CheckCircle2, XCircle, Send, Loader2,
} from 'lucide-react';
import { quotesApi, type QuoteListItem } from '../../shared/api/quotes';
import { clientsApi } from '../../shared/api/clients';

// ─── Status config ──────────────────────────────────────────────────────────

const statusConfig: Record<string, { label: string; icon: typeof Clock; className: string }> = {
    accepted: { label: 'Aceptado', icon: CheckCircle2, className: 'text-success bg-success/10' },
    viewed: { label: 'Visto', icon: FileText, className: 'text-cyan-400 bg-cyan-500/10' },
    sent: { label: 'Enviado', icon: Send, className: 'text-brand-400 bg-brand-500/10' },
    draft: { label: 'Borrador', icon: FileText, className: 'text-text-secondary bg-surface-hover' },
    rejected: { label: 'Rechazado', icon: XCircle, className: 'text-danger bg-danger/10' },
    expired: { label: 'Expirado', icon: Clock, className: 'text-warning bg-warning/10' },
};

const fallbackStatus = { label: 'Pendiente', icon: Clock, className: 'text-warning bg-warning/10' };

// ─── Dashboard Page ─────────────────────────────────────────────────────────

export const DashboardPage = () => {
    const [quotes, setQuotes] = useState<QuoteListItem[]>([]);
    const [clientsCount, setClientsCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [quotesData, clientsData] = await Promise.all([
                    quotesApi.getAll(),
                    clientsApi.getAll(),
                ]);
                setQuotes(quotesData);
                setClientsCount(clientsData.length);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const acceptedCount = quotes.filter(q => q.status === 'accepted').length;
    const acceptanceRate = quotes.length > 0 ? Math.round((acceptedCount / quotes.length) * 100) : 0;

    const stats = [
        { label: 'Presupuestos totales', value: String(quotes.length), icon: FileText, color: 'text-brand-400', bg: 'bg-brand-500/10' },
        { label: 'Tasa de aceptación', value: `${acceptanceRate}%`, icon: TrendingUp, color: 'text-success', bg: 'bg-success/10' },
        { label: 'Clientes activos', value: String(clientsCount), icon: Users, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-6 h-6 animate-spin text-brand-400" />
            </div>
        );
    }

    return (
        <div className="max-w-6xl space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight">Dashboard</h1>
                    <p className="text-sm text-text-secondary mt-1">Resumen de tu actividad</p>
                </div>
                <Link
                    to="/dashboard/create"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all"
                >
                    <Plus className="w-4 h-4" />
                    Nuevo Presupuesto
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="p-5 rounded-xl border border-border/50 bg-surface-card/30 backdrop-blur-sm"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <span className="text-xs font-semibold text-success flex items-center gap-0.5">
                                <ArrowUpRight className="w-3 h-3" />
                            </span>
                        </div>
                        <p className="text-2xl font-extrabold tabular-nums">{stat.value}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Quotes */}
            <div className="rounded-xl border border-border/50 bg-surface-card/30 backdrop-blur-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">
                        Presupuestos Recientes
                    </h2>
                    <Link
                        to="/dashboard/quotes"
                        className="text-xs text-brand-400 hover:text-brand-300 font-semibold transition-colors"
                    >
                        Ver todos →
                    </Link>
                </div>

                <div className="divide-y divide-border/20">
                    {quotes.length === 0 ? (
                        <div className="px-6 py-16 text-center text-text-secondary">
                            <FileText className="w-8 h-8 mx-auto mb-3 opacity-30" />
                            <p className="text-sm">No tenés presupuestos aún</p>
                            <Link
                                to="/dashboard/create"
                                className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-all"
                            >
                                <Plus className="w-4 h-4" />
                                Crear el primero
                            </Link>
                        </div>
                    ) : (
                        quotes.slice(0, 5).map((quote) => {
                            const status = statusConfig[quote.status] || fallbackStatus;
                            const StatusIcon = status.icon;
                            return (
                                <div
                                    key={quote.id}
                                    onClick={() => navigate(`/dashboard/quotes/${quote.id}`)}
                                    className="flex items-center justify-between px-6 py-4 hover:bg-surface-hover/50 transition-colors cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center">
                                            <FileText className="w-4 h-4 text-text-secondary" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">{quote.clientName || 'Sin cliente'}</p>
                                            <p className="text-xs text-text-secondary font-mono">{quote.quoteNumber}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-sm font-bold tabular-nums hidden sm:block">
                                            ${quote.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </span>
                                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${status.className}`}>
                                            <StatusIcon className="w-3 h-3" />
                                            {status.label}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};
