// Simple helper to safely render content
const safeRender = (value: any, fallback: string = '') => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
};

// CRITICAL: This renderer MUST use the AI-generated palette colors
// DO NOT hardcode gradients or colors - use palette.primary, palette.background, etc.

export function HeroSectionSimple({ content, palette }: any) {
    // Respect AI's background choice
    const bgStyle = palette.background === '#FFFFFF' || palette.background === '#ffffff'
        ? { backgroundColor: '#FFFFFF' }
        : { background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})` };

    const textColor = palette.background === '#FFFFFF' ? palette.text : '#FFFFFF';

    return (
        <div
            className="min-h-[500px] flex items-center justify-center py-20 px-8"
            style={bgStyle}
        >
            <div className="max-w-4xl mx-auto text-center">
                <h1
                    className="text-5xl md:text-6xl font-bold mb-6"
                    style={{ color: textColor }}
                >
                    {safeRender(content.headline, 'Welcome')}
                </h1>
                <p
                    className="text-xl mb-8 opacity-90"
                    style={{ color: textColor }}
                >
                    {safeRender(content.subheadline, 'Build amazing things')}
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        className="px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                        style={{
                            backgroundColor: palette.background === '#FFFFFF' ? palette.primary : '#FFFFFF',
                            color: palette.background === '#FFFFFF' ? '#FFFFFF' : palette.primary,
                        }}
                    >
                        {safeRender(content.ctaPrimary, 'Get Started')}
                    </button>
                    {content.ctaSecondary && (
                        <button
                            className="px-8 py-4 rounded-lg font-semibold text-lg border-2 transition-all"
                            style={{
                                borderColor: textColor,
                                color: textColor,
                                backgroundColor: 'transparent',
                            }}
                        >
                            {safeRender(content.ctaSecondary, 'Learn More')}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
