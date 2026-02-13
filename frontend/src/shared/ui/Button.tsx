import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../lib/cn";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "ghost";
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", isLoading, children, disabled, ...props }, ref) => {
        const variants = {
            primary: "bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20",
            secondary: "bg-surface-card text-text-primary hover:bg-surface-hover border border-border",
            danger: "bg-danger text-white hover:opacity-90",
            ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-hover",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    className
                )}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
