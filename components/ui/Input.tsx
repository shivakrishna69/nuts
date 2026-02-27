import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { clsx } from 'clsx';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, className, type = 'text', ...props }, ref) => {
        const [isFocused, setIsFocused] = useState(false);
        const hasValue = props.value || props.defaultValue;

        return (
            <div className="w-full">
                <div className="relative">
                    <input
                        ref={ref}
                        type={type}
                        className={clsx(
                            'input peer',
                            error && 'border-red-500 focus:ring-red-500',
                            label && 'pt-6 pb-2',
                            className
                        )}
                        placeholder={label ? ' ' : props.placeholder}
                        onFocus={(e) => {
                            setIsFocused(true);
                            props.onFocus?.(e);
                        }}
                        onBlur={(e) => {
                            setIsFocused(false);
                            props.onBlur?.(e);
                        }}
                        {...props}
                    />
                    {label && (
                        <label
                            className={clsx(
                                'absolute left-4 transition-all duration-200 pointer-events-none',
                                isFocused || hasValue
                                    ? 'top-2 text-xs text-primary-600'
                                    : 'top-1/2 -translate-y-1/2 text-sm text-gray-400'
                            )}
                        >
                            {label}
                        </label>
                    )}
                </div>
                {error && (
                    <p className="mt-1 text-sm text-red-500">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1 text-sm text-gray-500">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
