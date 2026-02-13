import { useEffect, useState } from 'react';
import { Users, Plus, Search, MoreHorizontal, Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import { clientsApi, type ClientResponse } from '../../shared/api/clients';

// ─── Clients Page ───────────────────────────────────────────────────────────

export const ClientsPage = () => {
    const [clients, setClients] = useState<ClientResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        clientsApi.getAll()
            .then(setClients)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = clients.filter(
        (c) => c.name.toLowerCase().includes(search.toLowerCase()) ||
            (c.email || '').toLowerCase().includes(search.toLowerCase())
    );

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
                    <h1 className="text-2xl font-extrabold tracking-tight">Clientes</h1>
                    <p className="text-sm text-text-secondary mt-1">{clients.length} clientes registrados</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all">
                    <Plus className="w-4 h-4" />
                    Agregar Cliente
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/40" />
                <input
                    type="text"
                    placeholder="Buscar por nombre o email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-surface-card text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
            </div>

            {/* Client Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((client, i) => (
                    <div
                        key={client.id}
                        className="p-5 rounded-xl border border-border/50 bg-surface-card/30 backdrop-blur-sm hover:border-brand-500/30 transition-all cursor-pointer animate-fade-in-up"
                        style={{ animationDelay: `${i * 50}ms` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
                                    {client.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold">{client.name}</h3>
                                    <p className="text-xs text-text-secondary">{client.quotesCount} presupuestos</p>
                                </div>
                            </div>
                            <button className="p-1.5 rounded-lg text-text-secondary/40 hover:text-text-primary hover:bg-surface-hover transition-colors">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-1.5 text-xs text-text-secondary">
                            {client.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="w-3 h-3 flex-shrink-0" />
                                    {client.email}
                                </div>
                            )}
                            {client.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="w-3 h-3 flex-shrink-0" />
                                    {client.phone}
                                </div>
                            )}
                            {client.address && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-3 h-3 flex-shrink-0" />
                                    {client.address}
                                </div>
                            )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-border/30 flex justify-between items-center">
                            <span className="text-[10px] text-text-secondary/50 uppercase tracking-wider">Total facturado</span>
                            <span className="text-sm font-bold tabular-nums">
                                ${client.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="col-span-full text-center py-16 text-text-secondary">
                        <Users className="w-8 h-8 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">{clients.length === 0 ? 'No tenés clientes aún' : 'No se encontraron clientes'}</p>
                    </div>
                )}
            </div>
        </div>
    );
};
