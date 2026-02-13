import { type TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '../lib/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="mb-1 block text-sm font-medium text-text-secondary">
                        {label}
                    </label>
                )}
                <textarea
                    className={cn(
                        "flex w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-500/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all resize-none",
                        error && "border-danger focus:ring-danger/50",
                        className
                    )}
                    ref={ref}
                    rows={3}
                    {...props}
                />
                {error && <span className="mt-1 text-xs text-danger">{error}</span>}
            </div>
        );
    }
);
Textarea.displayName = 'Textarea';

export { Textarea };
