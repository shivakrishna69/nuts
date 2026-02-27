import { HTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'gradient' | 'bordered' | 'premium';
    hover?: boolean;
    children: React.ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ variant = 'default', hover = true, className, children, ...props }, ref) => {
        const variants = {
            default: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-md',
            glass: 'card-glass',
            gradient: 'bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-200 dark:border-primary-800',
            bordered: 'bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-700',
            premium: 'card-premium',
        };

        return (
            <div
                ref={ref}
                className={clsx(
                    'rounded-2xl p-6 transition-all duration-300',
                    variants[variant],
                    hover && 'hover:shadow-lg hover:-translate-y-1',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';
