import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { QuoteEditor } from '../../features/quote-editor';
import { CompanyProfile } from '../../features/company-profile';
import { QuotePreview } from '../../widgets/quote-preview';
import { useQuoteStore } from '../../entities/quote';

/**
 * Hardened print CSS injected into the react-to-print iframe.
 */
const PRINT_PAGE_STYLE = `
    @page {
        size: A4;
        margin: 0mm;
    }
    @media print {
        :root {
            color-scheme: light !important;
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
        .no-print,
        [data-no-print] {
            display: none !important;
        }
    }
`;

export const CreateQuoteDashboardPage = () => {
    const contentRef = useRef<HTMLDivElement>(null);
    const quoteNumber = useQuoteStore((s) => s.quote.quoteNumber);

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `Presupuesto-${quoteNumber || 'nuevo'}`,
        pageStyle: PRINT_PAGE_STYLE,
    });

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-extrabold tracking-tight">Nuevo Presupuesto</h1>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {/* Left Panel — Editor */}
                <section className="xl:col-span-5 w-full space-y-0 no-print">
                    <CompanyProfile />
                    <QuoteEditor onPrint={() => handlePrint()} />
                </section>

                {/* Right Panel — Preview */}
                <section className="xl:col-span-7 w-full">
                    <QuotePreview ref={contentRef} />
                </section>
            </div>
        </div>
    );
};
