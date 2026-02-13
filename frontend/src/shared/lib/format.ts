/**
 * Formats an ISO date string (YYYY-MM-DD) to a localized Spanish (Argentina) format.
 *
 * @param dateStr - ISO date string, e.g. "2026-03-15"
 * @param style  - "long" → "15 de marzo de 2026" | "short" → "15 mar 2026"
 * @returns Formatted date string, or empty string if input is falsy
 *
 * @example
 * formatDate('2026-03-15')         // "15 de marzo de 2026"
 * formatDate('2026-03-15', 'short') // "15 mar 2026"
 */
export const formatDate = (dateStr: string, style: 'long' | 'short' = 'long'): string => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('es-AR', {
        day: '2-digit',
        month: style === 'long' ? 'long' : 'short',
        year: 'numeric',
    });
};

/**
 * Formats a number as currency.
 *
 * @param amount - Numeric value
 * @param currency - ISO currency code (default: "USD")
 * @returns Formatted string, e.g. "$1,500.00"
 */
export const formatCurrency = (amount: number, currency = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
    }).format(amount);
};
