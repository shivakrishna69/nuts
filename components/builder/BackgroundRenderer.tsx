import React from 'react';

type BackgroundType = 'solid' | 'gradient-linear' | 'gradient-radial' | 'mesh' | 'noise' | 'image' | 'pattern-dots' | 'pattern-grid';

interface BackgroundConfig {
    type: BackgroundType;
    colors: string[];
    opacity?: number;
    settings?: any;
}

interface BackgroundRendererProps {
    config?: BackgroundConfig;
    className?: string; // Allow overrides
}

export function BackgroundRenderer({ config, className = '' }: BackgroundRendererProps) {
    if (!config) return null;

    const { type, colors = [], opacity = 1, settings } = config;
    const baseColor = colors[0] || '#ffffff';
    const secondaryColor = colors[1] || baseColor;
    const accentColor = colors[2] || secondaryColor;

    // Common container style
    const containerStyle: React.CSSProperties = {
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: type === 'image' ? 'transparent' : baseColor,
    };

    // Render based on type
    switch (type) {
        case 'mesh':
            return (
                <div style={containerStyle} className={className}>
                    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] opacity-60 mix-blend-multiply filter blur-[100px] animate-pulse-slow"
                        style={{
                            background: `radial-gradient(circle at 50% 50%, ${secondaryColor}, transparent 50%),
                                          radial-gradient(circle at 100% 0%, ${accentColor}, transparent 50%),
                                          radial-gradient(circle at 0% 100%, ${baseColor}, transparent 50%)`
                        }} />
                    {/* Noise Overlay */}
                    <div className="absolute inset-0 opacity-20"
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} />
                </div>
            );

        case 'pattern-dots':
            return (
                <div style={containerStyle} className={className}>
                    <div className="absolute inset-0"
                        style={{
                            backgroundImage: `radial-gradient(${secondaryColor} 1px, transparent 1px)`,
                            backgroundSize: settings?.size || '24px 24px',
                            opacity: opacity
                        }} />
                </div>
            );

        case 'pattern-grid':
            return (
                <div style={containerStyle} className={className}>
                    <div className="absolute inset-0"
                        style={{
                            backgroundImage: `linear-gradient(${secondaryColor} 1px, transparent 1px), linear-gradient(90deg, ${secondaryColor} 1px, transparent 1px)`,
                            backgroundSize: settings?.size || '40px 40px',
                            opacity: opacity
                        }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black to-transparent" />
                </div>
            );

        case 'gradient-linear':
            return (
                <div style={{ ...containerStyle, background: `linear-gradient(${settings?.angle || '135deg'}, ${colors.join(', ')})` }} className={className} />
            );

        case 'gradient-radial':
            return (
                <div style={{ ...containerStyle, background: `radial-gradient(circle at center, ${colors.join(', ')})` }} className={className} />
            );

        case 'noise':
            return (
                <div style={containerStyle} className={className}>
                    <div className="absolute inset-0"
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`, opacity: 0.05 }} />
                </div>
            );

        default: // Solid
            return <div style={containerStyle} className={className} />;
    }
}
