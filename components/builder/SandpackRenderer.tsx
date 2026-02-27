import { SandpackProvider, SandpackPreview, SandpackLayout } from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";

export const SandpackRenderer = ({ code }: { code: string }) => {
    const { theme } = useTheme();

    return (
        <div className="h-full w-full relative">
            {/* FORCE ENDLESS HEIGHT OVERRIDE */}
            <style dangerouslySetInnerHTML={{
                __html: `
                /* NUCLEAR OPTION FOR HEIGHT */
                [class*="sp-preview"], 
                [class*="sp-preview-iframe"], 
                [class*="sp-preview-container"], 
                [class*="sp-layout"],
                iframe[title="Sandpack Preview"] {
                    min-height: 100vh !important;
                    max-height: none !important;
                    height: 100vh !important;
                }
                .sp-preview-iframe, iframe {
                    height: 100vh !important;
                    flex-grow: 1 !important;
                }
            `}} />
            <SandpackProvider
                template="react-ts"
                theme={theme === "dark" ? "dark" : "light"}
                files={{
                    "/App.tsx": code,
                    "/components/ui/Badge.tsx": `
import React, { ReactNode } from 'react';

export function Badge({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
}: {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'glass' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
}) {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200';
    const sizeClasses = { sm: 'px-2 py-1 text-xs', md: 'px-3 py-1.5 text-sm', lg: 'px-4 py-2 text-base' };
    const variantClasses = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700',
        secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white',
        accent: 'bg-purple-600 text-white hover:bg-purple-700',
        success: 'bg-green-600 text-white hover:bg-green-700',
        warning: 'bg-yellow-500 text-white hover:bg-yellow-600',
        error: 'bg-red-600 text-white hover:bg-red-700',
        glass: 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20',
        outline: 'bg-transparent border-2 border-gray-300 text-gray-700',
    };
    return (
        <span className={\`\${baseClasses} \${sizeClasses[size]} \${variantClasses[variant]} \${onClick ? 'cursor-pointer' : ''} \${className}\`} onClick={onClick}>
            {children}
        </span>
    );
}
                    `,
                    "/styles.css": `
                        body { margin: 0; padding: 0; min-height: 100vh; background: transparent; }
                        #root { min-height: 100vh; display: flex; flex-direction: column; }
                    `
                }}
                options={{
                    externalResources: [
                        "https://cdn.tailwindcss.com",
                        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
                        "/styles.css"
                    ],
                    classes: {
                        "sp-wrapper": "h-full",
                        "sp-layout": "h-full border-none",
                        "sp-preview": "h-full !min-h-0 !max-h-none",
                    }
                }}
                customSetup={{
                    dependencies: {
                        "lucide-react": "^0.263.1",
                        "clsx": "^2.0.0",
                        "tailwind-merge": "^1.14.0",
                        "framer-motion": "^10.16.4",
                        "react": "^18.2.0",
                        "react-dom": "^18.2.0"
                    }
                }}
            >
                <SandpackLayout style={{ height: '100%' }}>
                    <SandpackPreview
                        style={{ height: '100%' }}
                        showOpenInCodeSandbox={false}
                    />
                </SandpackLayout>
            </SandpackProvider>
        </div>
    );
};
