import { useQuoteStore } from '../../../entities/quote';
import { cn } from '../../../shared/lib/cn';
import { LayoutTemplate, Columns3, Minus } from 'lucide-react';

const templates = [
    { id: 'modern', name: 'Moderno', description: 'Limpio y profesional', icon: LayoutTemplate, gradient: 'from-brand-500 to-cyan-500' },
    { id: 'classic', name: 'Clásico', description: 'Formal y elegante', icon: Columns3, gradient: 'from-slate-600 to-slate-800' },
    { id: 'minimal', name: 'Minimal', description: 'Simple y directo', icon: Minus, gradient: 'from-gray-400 to-gray-600' },
] as const;

export const TemplateSelector = () => {
    const { quote, updateQuoteInfo } = useQuoteStore();

    return (
        <div>
            <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Plantilla</h3>
            <div className="grid grid-cols-3 gap-2">
                {templates.map((template) => {
                    const Icon = template.icon;
                    const isSelected = quote.templateId === template.id;
                    return (
                        <button
                            key={template.id}
                            onClick={() => updateQuoteInfo('templateId', template.id)}
                            className={cn(
                                "relative group flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200",
                                isSelected
                                    ? "border-brand-500 bg-brand-500/10 shadow-lg shadow-brand-900/20"
                                    : "border-border hover:border-brand-500/30 hover:bg-surface-hover"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                                isSelected
                                    ? `bg-gradient-to-br ${template.gradient} shadow-md`
                                    : "bg-surface-hover group-hover:bg-surface"
                            )}>
                                <Icon className={cn("w-4 h-4", isSelected ? "text-white" : "text-text-secondary")} />
                            </div>
                            <div className="text-center">
                                <span className={cn(
                                    "text-xs font-semibold block",
                                    isSelected ? "text-brand-400" : "text-text-secondary"
                                )}>
                                    {template.name}
                                </span>
                                <span className="text-[10px] text-text-secondary/60 hidden md:block">
                                    {template.description}
                                </span>
                            </div>
                            {isSelected && (
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-500 rounded-full border-2 border-surface-card" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
