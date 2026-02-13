import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Printer, RotateCcw, Calendar, Save, LogIn } from 'lucide-react';
import { useQuoteStore } from '../../../entities/quote';
import { useAuthStore } from '../../../entities/auth';
import { quotesApi } from '../../../shared/api/quotes';
import { Button, Card, Input, Textarea } from '../../../shared/ui';
import { TemplateSelector } from '../../template-selector';
import { QuoteItemRow } from './QuoteItemRow';

interface QuoteEditorProps {
    onPrint?: () => void;
}

export const QuoteEditor = ({ onPrint }: QuoteEditorProps) => {
    const { quote, addItem, updateQuoteInfo, reset } = useQuoteStore();
    const navigate = useNavigate();
    const user = useAuthStore((s) => s.user);
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!user) {
            navigate('/register');
            return;
        }

        setIsSaving(true);
        try {
            await quotesApi.create({
                quoteNumber: quote.quoteNumber,
                clientName: quote.clientName,
                clientId: undefined, // future: select from CRM
                templateId: 'minimal', // hardcoded for now or from store
                currency: 'USD',
                notes: quote.notes,
                validUntil: quote.validUntil,
                items: quote.items.map(i => ({
                    description: i.description,
                    quantity: i.quantity,
                    unitPrice: i.unitPrice,
                    taxRate: i.taxRate,
                    subtotal: i.subtotal,
                    taxAmount: i.taxAmount,
                    total: i.total,
                    sortOrder: 0
                }))
            });
            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to save quote:', error);
            alert('Error al guardar el presupuesto');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Card className="flex flex-col gap-6 animate-fade-in-up" data-no-print style={{ animationDelay: '100ms' }}>
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-900/30">
                        <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-text-primary">Editor de Presupuesto</h2>
                        <p className="text-xs text-text-secondary">Complete la información del cliente y los ítems.</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" onClick={reset} title="Reiniciar" className="p-2">
                        <RotateCcw className="w-4 h-4" />
                    </Button>

                    <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={user ? "bg-success hover:bg-success-hover text-white gap-2" : "bg-brand-600 gap-2"}
                    >
                        {isSaving ? (
                            <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full place-self-center" />
                        ) : user ? (
                            <>
                                <Save className="w-4 h-4" />
                                <span className="hidden sm:inline">Guardar</span>
                            </>
                        ) : (
                            <>
                                <LogIn className="w-4 h-4" />
                                <span className="hidden sm:inline">Registrate para Guardar</span>
                            </>
                        )}
                    </Button>

                    {onPrint && (
                        <Button onClick={onPrint} variant="secondary" className="gap-2">
                            <Printer className="w-4 h-4" />
                            <span className="hidden sm:inline">Imprimir PDF</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Template Selector */}
            <TemplateSelector />

            {/* Client Info */}
            <div className="space-y-3">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Datos del Cliente</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                        label="Cliente / Empresa"
                        placeholder="Nombre del cliente"
                        value={quote.clientName}
                        onChange={(e) => updateQuoteInfo('clientName', e.target.value)}
                    />
                    <Input
                        label="Email de contacto"
                        placeholder="cliente@ejemplo.com"
                        type="email"
                        value={quote.clientEmail}
                        onChange={(e) => updateQuoteInfo('clientEmail', e.target.value)}
                    />
                    <Input
                        label="Dirección del Cliente"
                        placeholder="Calle 123, Ciudad"
                        value={quote.clientAddress}
                        onChange={(e) => updateQuoteInfo('clientAddress', e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-3">
                        <Input
                            label="Nº Presupuesto"
                            value={quote.quoteNumber}
                            onChange={(e) => updateQuoteInfo('quoteNumber', e.target.value)}
                        />
                        <div className="relative">
                            <Input
                                label="Válido hasta"
                                type="date"
                                value={quote.validUntil}
                                onChange={(e) => updateQuoteInfo('validUntil', e.target.value)}
                            />
                            <Calendar className="absolute right-3 top-[34px] w-3.5 h-3.5 text-text-secondary/40 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                        Ítems ({quote.items.length})
                    </h3>
                </div>

                <div className="space-y-3">
                    {quote.items.map((item, index) => (
                        <QuoteItemRow key={item.id} item={item} index={index} />
                    ))}

                    {quote.items.length === 0 && (
                        <div className="text-center py-12 border-2 border-dashed border-border rounded-xl text-text-secondary">
                            <FileText className="w-8 h-8 mx-auto mb-3 opacity-30" />
                            <p className="text-sm">No hay ítems agregados aún</p>
                            <p className="text-xs opacity-60 mt-1">Haz click en el botón de abajo para comenzar</p>
                        </div>
                    )}
                </div>

                <Button onClick={addItem} variant="secondary" className="w-full border-dashed hover:border-brand-500/50 hover:bg-brand-500/5 transition-all">
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar Ítem
                </Button>
            </div>

            {/* Notes */}
            <div>
                <Textarea
                    label="Notas / Condiciones"
                    placeholder="Términos y condiciones, forma de pago, notas adicionales..."
                    value={quote.notes}
                    onChange={(e) => updateQuoteInfo('notes', e.target.value)}
                    rows={3}
                />
            </div>

            {/* Totals */}
            <div className="pt-4 border-t border-border space-y-2">
                <div className="flex justify-between items-center text-sm text-text-secondary">
                    <span>Subtotal (sin impuestos)</span>
                    <span className="tabular-nums">${quote.subtotalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-text-secondary">
                    <span>Total Impuestos</span>
                    <span className="tabular-nums">${quote.totalTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold text-text-primary pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="tabular-nums bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                        ${quote.totalAmount.toFixed(2)}
                    </span>
                </div>
            </div>
        </Card>
    );
};
