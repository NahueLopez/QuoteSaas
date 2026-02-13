import { Trash2 } from 'lucide-react';
import { type QuoteItem, useQuoteStore } from '../../../entities/quote';
import { Button, Input, Select } from '../../../shared/ui';

const TAX_OPTIONS = [
    { value: 0, label: '0%' },
    { value: 10.5, label: '10.5%' },
    { value: 21, label: '21%' },
    { value: 27, label: '27%' },
];

interface QuoteItemRowProps {
    item: QuoteItem;
    index: number;
}

export const QuoteItemRow = ({ item, index }: QuoteItemRowProps) => {
    const { updateItem, removeItem } = useQuoteStore();

    return (
        <div
            className="group relative bg-surface/40 border border-border/50 rounded-lg p-3 hover:border-brand-500/30 transition-all animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            {/* Row number badge */}
            <div className="absolute -left-2 -top-2 w-5 h-5 rounded-full bg-brand-600 text-[10px] text-white font-bold flex items-center justify-center shadow-lg">
                {index + 1}
            </div>

            {/* Description takes full width */}
            <div className="mb-2">
                <Input
                    placeholder="Descripción del servicio o producto"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    className="!bg-transparent !border-transparent focus:!border-border focus:!bg-surface-card text-sm"
                />
            </div>

            {/* Numbers row */}
            <div className="grid grid-cols-12 gap-2 items-end">
                <div className="col-span-3">
                    <Input
                        label="Cant."
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                        className="text-center text-sm"
                    />
                </div>
                <div className="col-span-3">
                    <Input
                        label="Precio"
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="text-sm"
                    />
                </div>
                <div className="col-span-2">
                    <Select
                        label="IVA"
                        value={item.taxRate}
                        onChange={(e) => updateItem(item.id, 'taxRate', parseFloat(e.target.value))}
                        options={TAX_OPTIONS}
                        className="text-xs"
                    />
                </div>
                <div className="col-span-3">
                    <label className="mb-1 block text-sm font-medium text-text-secondary">Total</label>
                    <div className="h-10 flex items-center justify-end px-3 bg-surface border border-border rounded-md text-text-primary text-sm font-semibold tabular-nums">
                        ${item.total.toFixed(2)}
                    </div>
                </div>
                <div className="col-span-1 flex justify-center items-end">
                    <Button
                        variant="ghost"
                        className="text-text-secondary hover:text-danger hover:bg-danger/10 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeItem(item.id)}
                        title="Eliminar ítem"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};
