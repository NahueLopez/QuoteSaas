import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Printer, Zap } from 'lucide-react';
import { QuoteEditor } from '../features/quote-editor';
import { CompanyProfile } from '../features/company-profile';
import { QuotePreview } from '../widgets/quote-preview';
import { useQuoteStore } from '../entities/quote';
import { Button } from '../shared/ui';

/**
 * Hardened print CSS injected into the react-to-print iframe.
 * Forces light-mode rendering and overrides ALL Tailwind v4 dark-theme
 * CSS variables so no dark surfaces bleed into the PDF.
 */
const PRINT_PAGE_STYLE = `
    @page {
        size: A4;
        margin: 0mm;
    }
    @media print {
        :root {
            color-scheme: light !important;
            /* Override Tailwind v4 dark theme variables */
            --color-surface: #ffffff !important;
            --color-surface-card: #ffffff !important;
            --color-surface-hover: #f8fafc !important;
            --color-text-primary: #1e293b !important;
            --color-text-secondary: #64748b !important;
            --color-border: #e2e8f0 !important;
        }
        html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            color: #1e293b !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        /* Hide elements marked as no-print (labels, badges) */
        .no-print,
        [data-no-print] {
            display: none !important;
        }
    }
`;

export const QuotePage = () => {
    const contentRef = useRef<HTMLDivElement>(null);
    const quoteNumber = useQuoteStore((s) => s.quote.quoteNumber);

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `Presupuesto-${quoteNumber || 'borrador'}`,
        pageStyle: PRINT_PAGE_STYLE,
        onAfterPrint: () => console.log('Print finished'),
    });

    return (
        <div className="min-h-screen bg-surface font-sans text-text-primary">
            {/* Header */}
            <header className="no-print border-b border-border glass sticky top-0 z-50">
                <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-900/30">
                            <Zap className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="text-base font-bold tracking-tight leading-tight">QuoteSaaS</h1>
                            <p className="text-[10px] text-text-secondary leading-tight">Presupuestos Profesionales</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-success/10 text-success border border-success/20">
                            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                            Auto-guardado
                        </div>
                        <Button
                            onClick={() => handlePrint()}
                            className="gap-2 text-sm"
                        >
                            <Printer className="w-4 h-4" />
                            <span className="hidden sm:inline">Imprimir / PDF</span>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-[1600px] mx-auto px-4 md:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Panel — Editor */}
                    <section className="lg:col-span-5 xl:col-span-5 w-full space-y-0 no-print">
                        <CompanyProfile />
                        <QuoteEditor onPrint={() => handlePrint()} />
                    </section>

                    {/* Right Panel — Preview (ref targets print area) */}
                    <section className="lg:col-span-7 xl:col-span-7 w-full">
                        <QuotePreview ref={contentRef} />
                    </section>
                </div>
            </main>
        </div>
    );
};
