import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../lib/cn';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                'rounded-xl border border-border bg-surface-card/50 p-6 shadow-sm backdrop-blur-sm',
                className
            )}
            {...props}
        />
    )
);
Card.displayName = 'Card';

export { Card };
