import { ReactNode } from 'react';

export interface BadgeProps {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'glass' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
}

export function Badge({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
}: BadgeProps) {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';

    const sizeClasses = {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1.5 text-sm',
        lg: 'px-4 py-2 text-base',
    };

    const variantClasses = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700',
        secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600',
        accent: 'bg-purple-600 text-white hover:bg-purple-700',
        success: 'bg-green-600 text-white hover:bg-green-700',
        warning: 'bg-yellow-500 text-white hover:bg-yellow-600',
        error: 'bg-red-600 text-white hover:bg-red-700',
        glass: 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20',
        outline: 'bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800',
    };

    const cursorClass = onClick ? 'cursor-pointer' : '';

    return (
        <span
            className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${cursorClass} ${className}`}
            onClick={onClick}
        >
            {children}
        </span>
    );
}
