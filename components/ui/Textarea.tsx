import { TextareaHTMLAttributes, forwardRef, useState } from 'react';
import { clsx } from 'clsx';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
    autoResize?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, helperText, autoResize = false, className, ...props }, ref) => {
        const [isFocused, setIsFocused] = useState(false);
        const hasValue = props.value || props.defaultValue;

        const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
            if (autoResize) {
                const target = e.currentTarget;
                target.style.height = 'auto';
                target.style.height = `${target.scrollHeight}px`;
            }
            if (props.onInput) {
                props.onInput(e as any);
            }
        };

        return (
            <div className="w-full">
                <div className="relative">
                    <textarea
                        ref={ref}
                        className={clsx(
                            'w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700',
                            'bg-white dark:bg-gray-800',
                            'text-gray-900 dark:text-white',
                            'placeholder-gray-500 dark:placeholder-gray-400',
                            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                            'transition-colors min-h-[100px] resize-y',
                            error && 'border-red-500 focus:ring-red-500',
                            label && 'pt-6 pb-2',
                            autoResize && 'resize-none overflow-hidden',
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
                        onInput={handleInput}
                        {...props}
                    />
                    {label && (
                        <label
                            className={clsx(
                                'absolute left-4 transition-all duration-200 pointer-events-none',
                                isFocused || hasValue
                                    ? 'top-2 text-xs text-blue-600 dark:text-blue-400'
                                    : 'top-6 text-sm text-gray-400'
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

Textarea.displayName = 'Textarea';
