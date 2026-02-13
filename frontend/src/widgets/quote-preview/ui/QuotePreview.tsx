import { forwardRef } from 'react';
import { useQuoteStore } from '../../../entities/quote';
import { useSettingsStore } from '../../../entities/settings';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { ModernTemplate } from './templates/ModernTemplate';

export const QuotePreview = forwardRef<HTMLDivElement>((_props, ref) => {
    const quote = useQuoteStore((s) => s.quote);
    const settings = useSettingsStore((s) => s.settings);

    const renderTemplate = () => {
        const props = { quote, settings };
        switch (quote.templateId) {
            case 'classic':
                return <ClassicTemplate {...props} />;
            case 'minimal':
                return <MinimalTemplate {...props} />;
            case 'modern':
            default:
                return <ModernTemplate {...props} />;
        }
    };

    return (
        <div className="sticky top-6">
            {/* Label — hidden during print */}
            <div className="no-print flex items-center justify-between mb-3 px-1">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Vista Previa</h3>
                <span className="text-[10px] text-text-secondary/50 font-mono">
                    {quote.templateId.toUpperCase()}
                </span>
            </div>

            {/* Preview Card — visible during print */}
            <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/40 border border-border/30 bg-white print:shadow-none print:rounded-none print:border-none">
                <div ref={ref} id="print-area">
                    {renderTemplate()}
                </div>
            </div>
        </div>
    );
});

QuotePreview.displayName = 'QuotePreview';
