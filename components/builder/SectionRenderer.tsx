'use client';

import { ColorPalette } from '@/lib/types';
import { BackgroundRenderer } from './BackgroundRenderer';
import {
    LayoutDashboard,
    ArrowRight,
    CheckCircle2,
    Play,
    Zap,
    Users,
    Star,
    Mail,
    MapPin,
    Phone
} from 'lucide-react';

interface SectionRendererProps {
    section: {
        type: string;
        content: Record<string, any>;
        styles?: Record<string, any>;
        background?: any;
    };
    palette: ColorPalette;
}

// Palette Safety Helper
const getSafePalette = (palette?: any) => ({
    primary: palette?.primary ?? "#6366F1",
    secondary: palette?.secondary ?? "#8B5CF6",
    accent: palette?.accent ?? "#22C55E",
    background: palette?.background ?? "#0B1220",
    surface: palette?.surface ?? "#111827",
    text: palette?.text ?? "#E5E7EB",
    // Ensure we have a muted text equivalent if not in palette
    mutedText: (palette && 'mutedText' in palette) ? palette.mutedText : "#9CA3AF"
});

const safeRender = (value: any, fallback: string = '') => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
};

export function SectionRenderer({ section, palette }: SectionRendererProps) {
    const { type, content, background } = section; // Destructure background

    // Render content wrapped with background
    const renderContent = () => {
        switch (type) {
            case 'hero':
                return <HeroSection content={content} palette={palette} />;
            case 'features':
                return <FeaturesSection content={content} palette={palette} />;
            case 'portfolio':
                // Assuming PortfolioSection, AboutSection, ContactSection, FooterSection, GenericSection are defined elsewhere or will be added.
                return <PortfolioSection content={content} palette={palette} />;
            case 'about':
                return <AboutSection content={content} palette={palette} />;
            case 'pricing':
                // Fallback for sections not yet fully patternized (using generic layout)
                return <GenericSection content={content} palette={palette} type={type} />;
            case 'testimonials':
                // Fallback for sections not yet fully patternized (using generic layout)
                return <GenericSection content={content} palette={palette} type={type} />;
            case 'contact':
                return <ContactSection content={content} palette={palette} />;
            case 'footer':
                return <FooterSection content={content} palette={palette} />;
            default:
                // Fallback for sections not yet fully patternized (using generic layout)
                return <GenericSection content={content} palette={palette} type={type} />;
        }
    };

    return (
        <div className="relative w-full">
            {/* Render Background Layer */}
            {background && (
                <BackgroundRenderer config={background} />
            )}

            {/* Section Content */}
            <div className="relative z-10">
                {renderContent()}
            </div>
        </div>
    );
}

// ==========================================
// HERO PATTERNS
// ==========================================
function HeroSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const pattern = content?.pattern || 'hero-centered';

    const mainColor = colors.primary;
    const textColor = colors.text;
    const bgColor = colors.background;

    // Badge Component
    const Badge = () => content?.badge ? (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide mb-6"
            style={{ backgroundColor: `${mainColor}15`, color: mainColor, border: `1px solid ${mainColor}30` }}>
            {content.badge}
        </span>
    ) : null;

    // Buttons
    const Actions = () => (
        <div className="flex flex-wrap gap-4 mt-8">
            {content?.ctaPrimary && (
                <button className="px-6 py-3 rounded-lg font-semibold shadow-lg transition-transform hover:scale-105"
                    style={{ backgroundColor: mainColor, color: '#fff' }}>
                    {content.ctaPrimary}
                </button>
            )}
            {content?.ctaSecondary && (
                <button className="px-6 py-3 rounded-lg font-semibold border transition-all hover:bg-black/5"
                    style={{ borderColor: mainColor, color: mainColor }}>
                    {content.ctaSecondary}
                </button>
            )}
        </div>
    );

    // PATTERN: BENTO GRID
    if (pattern === 'hero-bento') {
        return (
            <section className="py-20 px-4 md:px-8" style={{ backgroundColor: bgColor }}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 h-full min-h-[600px]">
                    {/* Main Text Block */}
                    <div className="md:col-span-7 md:row-span-2 p-8 md:p-12 rounded-3xl flex flex-col justify-center relative overflow-hidden group"
                        style={{ backgroundColor: palette.surface || '#f5f5f5' }}>
                        <div className="relative z-10">
                            <Badge />
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: textColor }}>
                                {content.headline}
                            </h1>
                            <p className="text-lg md:text-xl opacity-80 max-w-lg mb-4" style={{ color: textColor }}>
                                {content.subheadline}
                            </p>
                            <Actions />
                        </div>
                        {/* Decorative Blob */}
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20"
                            style={{ backgroundColor: mainColor }} />
                    </div>

                    {/* Image/Visual Block */}
                    <div className="md:col-span-5 md:row-span-1 min-h-[250px] rounded-3xl overflow-hidden relative">
                        {content.images?.[0] ? (
                            <img src={content.images[0]} alt="Hero" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <LayoutDashboard className="w-12 h-12 opacity-20" style={{ color: mainColor }} />
                            </div>
                        )}
                    </div>

                    {/* Stat/Secondary Block */}
                    <div className="md:col-span-5 md:row-span-1 p-8 rounded-3xl flex flex-col justify-center"
                        style={{ backgroundColor: mainColor, color: '#fff' }}>
                        <div className="text-4xl font-bold mb-2">98%</div>
                        <div className="opacity-80">Customer Satisfaction Score based on feedback</div>
                    </div>
                </div>
            </section>
        );
    }

    // PATTERN: SAAS / MODERN SPLIT
    if (pattern === 'hero-saas' || pattern.includes('split')) {
        const reverse = pattern.includes('left') || pattern === 'hero-split-left';
        return (
            <section className="py-24 px-4 md:px-8 overflow-hidden relative" style={{ backgroundColor: bgColor }}>
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none"
                    style={{ background: `linear-gradient(to left, ${mainColor}, transparent)` }} />

                <div className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center ${reverse ? 'md:grid-flow-dense' : ''}`}>
                    <div className={reverse ? 'md:col-start-2' : ''}>
                        <Badge />
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight" style={{ color: textColor }}>
                            {content.headline}
                        </h1>
                        <p className="text-xl opacity-70 mb-8 leading-relaxed" style={{ color: textColor }}>
                            {content.subheadline}
                        </p>
                        <Actions />

                        {/* Trust Badges */}
                        <div className="mt-12 flex items-center gap-4 text-sm font-medium opacity-60" style={{ color: textColor }}>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-300" />
                                ))}
                            </div>
                            <p>Trusted by 1,000+ teams</p>
                        </div>
                    </div>

                    <div className="relative group">
                        {/* Abstract Shape */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20 transform rotate-3 rounded-2xl md:scale-105 border border-white/10"
                            style={{ border: `1px solid ${mainColor}20` }} />

                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 aspect-video md:aspect-square flex items-center justify-center">
                            {content.images?.[0] ? (
                                <img src={content.images[0]} className="w-full h-full object-cover" alt="Hero" />
                            ) : (
                                <div className="text-center p-8">
                                    <Zap className="w-16 h-16 mx-auto mb-4" style={{ color: mainColor }} />
                                    <h3 className="text-lg font-bold">App Interface</h3>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // PATTERN: MINIMAL / TYPOGRAPHY
    if (pattern === 'hero-minimal' || pattern === 'hero-typography-bold') {
        return (
            <section className="py-32 px-4 md:px-8 text-center max-w-5xl mx-auto" style={{ backgroundColor: bgColor }}>
                <div className="space-y-8">
                    <Badge />
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter" style={{ color: textColor, lineHeight: 0.9 }}>
                        {content.headline}
                    </h1>
                    <p className="text-2xl md:text-3xl font-light leading-relaxed max-w-3xl mx-auto" style={{ color: textColor, opacity: 0.8 }}>
                        {content.subheadline}
                    </p>
                    <div className="pt-8 flex justify-center">
                        <Actions />
                    </div>
                </div>
            </section>
        )
    }

    // DEFAULT: CENTERED / MODERN
    return (
        <section className="py-32 px-4 md:px-8 relative overflow-hidden flex items-center justify-center min-h-[80vh]"
            style={{ backgroundColor: bgColor }}>

            {/* Soft Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none" />

            {/* Background Image if available */}
            {content.images?.[0] && (
                <div className="absolute inset-0 z-0 opacity-20 blur-sm scale-110"
                    style={{ backgroundImage: `url(${content.images[0]})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            )}

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                <div className="flex justify-center">
                    <Badge />
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700"
                    style={{ color: textColor }}>
                    {content.headline}
                </h1>
                <p className="text-xl md:text-2xl opacity-70 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100"
                    style={{ color: textColor }}>
                    {content.subheadline}
                </p>
                <div className="flex justify-center animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
                    <Actions />
                </div>
            </div>
        </section>
    );
}


// ==========================================
// FEATURES PATTERNS
// ==========================================
function FeaturesSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const pattern = content?.pattern || 'features-grid-3';

    const mainColor = colors.primary;
    const textColor = colors.text;
    const bgColor = colors.surface || colors.background; // Use surface if available for contrast

    const items = content?.features || content?.items || [];

    return (
        <section className="py-24 px-4 md:px-8" style={{ backgroundColor: bgColor }}>
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: textColor }}>
                        {content?.headline || 'Features'}
                    </h2>
                    <p className="text-lg opacity-70" style={{ color: textColor }}>
                        {content?.subheadline}
                    </p>
                </div>

                {/* PATTERN: BENTO / MASONRY */}
                {pattern === 'features-bento' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                        {items.slice(0, 5).map((feature: any, i: number) => (
                            <div key={i}
                                className={`rounded-3xl p-8 relative overflow-hidden group transition-all hover:shadow-xl
                                    ${i === 0 || i === 3 ? 'md:col-span-2' : ''}
                                    ${i === 2 ? 'md:row-span-2 bg-gradient-to-b from-transparent to-black/5' : ''}
                                 `}
                                style={{ backgroundColor: colors.background }}>
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div className="p-3 rounded-xl w-fit mb-4" style={{ backgroundColor: `${mainColor}10` }}>
                                        <Star className="w-6 h-6" style={{ color: mainColor }} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2" style={{ color: textColor }}>{feature.title}</h3>
                                        <p className="opacity-70 text-sm" style={{ color: textColor }}>{feature.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* PATTERN: ZIGZAG */}
                {pattern === 'features-zigzag' && (
                    <div className="space-y-24">
                        {items.map((feature: any, i: number) => (
                            <div key={i} className={`flex flex-col gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                <div className="flex-1 space-y-4">
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                                        style={{ backgroundColor: mainColor, color: '#fff' }}>
                                        {i + 1}
                                    </div>
                                    <h3 className="text-3xl font-bold" style={{ color: textColor }}>{feature.title}</h3>
                                    <p className="text-lg opacity-70 leading-relaxed" style={{ color: textColor }}>
                                        {feature.description}
                                    </p>
                                    <button className="text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all" style={{ color: mainColor }}>
                                        Learn more <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex-1 w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-200 dark:bg-gray-800 flex items-center justify-center group">
                                    {feature.icon || <Zap className="w-20 h-20 opacity-20 group-hover:scale-110 transition-transform" style={{ color: mainColor }} />}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* PATTERN: CARDS (Default) */}
                {(!['features-bento', 'features-zigzag'].includes(pattern)) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {items.map((feature: any, i: number) => (
                            <div key={i} className="p-8 rounded-2xl border hover:border-transparent hover:shadow-2xl transition-all duration-300 group"
                                style={{
                                    borderColor: colors.accent || '#e5e5e5', // Safe fallback if border missing
                                    backgroundColor: colors.background
                                }}>
                                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                                    style={{ backgroundColor: `${mainColor}10` }}>
                                    <CheckCircle2 className="w-7 h-7" style={{ color: mainColor }} />
                                </div>
                                <h3 className="text-xl font-bold mb-3" style={{ color: textColor }}>{feature.title}</h3>
                                <p className="opacity-70 leading-relaxed" style={{ color: textColor }}>
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

// ==========================================
// ABOUT PATTERNS
// ==========================================
function AboutSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const mainColor = colors.primary;
    const textColor = colors.text;
    const bgColor = colors.background;

    // Layout: Profile Split or Stats Grid
    const isProfileMode = content?.avatar || content?.bio;

    return (
        <section className="py-24 px-8" style={{ backgroundColor: bgColor }}>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                {/* Left: Bio & Skills */}
                <div className="space-y-8">
                    <h2 className="text-4xl font-bold" style={{ color: textColor }}>
                        {content?.headline || "About Me"}
                    </h2>
                    <div className="prose prose-lg opacity-80" style={{ color: textColor }}>
                        {content?.bio?.split('\n').map((line: string, i: number) => (
                            <p key={i}>{line}</p>
                        ))}
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-3">
                        {Array.isArray(content?.bullets) && content.bullets.map((bull: string, i: number) => (
                            <li key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: mainColor }} />
                                <span style={{ color: textColor }}>{bull}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Stats Grid */}
                    {Array.isArray(content?.stats) && (
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-gray-800">
                            {content.stats.map((stat: any, i: number) => (
                                <div key={i}>
                                    <div className="text-3xl font-bold mb-1" style={{ color: mainColor }}>
                                        {typeof stat === 'object' ? stat.value : stat}
                                    </div>
                                    <div className="text-sm uppercase tracking-wider opacity-60" style={{ color: textColor }}>
                                        {typeof stat === 'object' ? stat.label : 'Stat'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: Visual or Skills Cloud */}
                <div className="relative">
                    {/* Skills Chips */}
                    {content?.skills && (
                        <div className="absolute -top-10 -right-10 opacity-10 animate-pulse pointer-events-none">
                            <Star className="w-64 h-64" style={{ color: mainColor }} />
                        </div>
                    )}

                    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 relative z-10">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: textColor }}>
                            <Zap className="w-5 h-5" style={{ color: mainColor }} />
                            Expertise
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {Array.isArray(content?.skills) && content.skills.map((skill: string, i: number) => (
                                <span key={i} className="px-4 py-2 rounded-full text-sm font-semibold border"
                                    style={{
                                        borderColor: i % 2 === 0 ? colors.secondary : mainColor,
                                        color: i % 2 === 0 ? colors.secondary : mainColor,
                                        backgroundColor: bgColor
                                    }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ==========================================
// PORTFOLIO PATTERNS
// ==========================================
function PortfolioSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const textColor = colors.text;
    let items = content?.projects || content?.items || [];
    if (!Array.isArray(items)) items = [];

    const mainColor = colors.primary;

    return (
        <section className="py-24 px-4 md:px-8" style={{ backgroundColor: colors.surface }}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-sm font-bold uppercase tracking-widest mb-2 block" style={{ color: mainColor }}>Selected Work</span>
                        <h2 className="text-4xl md:text-5xl font-bold" style={{ color: textColor }}>
                            {content?.headline || "Portfolio"}
                        </h2>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 rounded-full border transition-colors hover:bg-black/5"
                        style={{ borderColor: textColor, color: textColor }}>
                        View All Projects <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                {/* Masonry / Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item: any, i: number) => (
                        <div key={i} className="group relative rounded-2xl overflow-hidden cursor-pointer"
                            style={{ height: i % 3 === 0 ? '400px' : '300px' }}>

                            {/* Image Placeholder */}
                            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 transition-transform duration-700 group-hover:scale-110">
                                {item.image ? (
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center opacity-10">
                                        <LayoutDashboard className="w-20 h-20" style={{ color: textColor }} />
                                    </div>
                                )}
                            </div>

                            {/* Overlay Content */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <div className="text-xs font-bold text-white/60 mb-2 uppercase">{item.category || 'Design'}</div>
                                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-white/80 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 text-sm">
                                    {item.description}
                                </p>
                                <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                                    {item.tags?.slice(0, 3).map((tag: string, t: number) => (
                                        <span key={t} className="px-2 py-1 bg-white/10 backdrop-blur-md rounded text-xs text-white border border-white/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ==========================================
// CONTACT PATTERNS
// ==========================================
function ContactSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const mainColor = colors.primary;
    const textColor = colors.text;

    return (
        <section className="py-24 px-8" style={{ backgroundColor: colors.background }}>
            <div className="max-w-5xl mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2"
                style={{ backgroundColor: colors.surface }}>

                {/* Left Info */}
                <div className="p-12 text-white relative flex flex-col justify-between"
                    style={{ backgroundColor: mainColor }}>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">{content?.headline || "Let's Talk"}</h2>
                        <p className="opacity-80 mb-12 text-lg">
                            {content?.subheadline || "Ready to start your next project?"}
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <Mail className="w-6 h-6 opacity-70" />
                                <span>hello@example.com</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <MapPin className="w-6 h-6 opacity-70" />
                                <span>123 Design St, Creative City</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="w-6 h-6 opacity-70" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
                </div>

                {/* Right Form */}
                <div className="p-12">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-sm font-medium mb-2 opacity-70" style={{ color: textColor }}>Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-lg border bg-transparent focus:ring-2 outline-none transition-all"
                                style={{ borderColor: colors.accent || '#e5e5e5', color: textColor }}
                                placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 opacity-70" style={{ color: textColor }}>Email</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg border bg-transparent focus:ring-2 outline-none transition-all"
                                style={{ borderColor: colors.accent || '#e5e5e5', color: textColor }}
                                placeholder="john@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 opacity-70" style={{ color: textColor }}>Message</label>
                            <textarea rows={4} className="w-full px-4 py-3 rounded-lg border bg-transparent focus:ring-2 outline-none transition-all"
                                style={{ borderColor: colors.accent || '#e5e5e5', color: textColor }}
                                placeholder="Tell us about your project..." />
                        </div>
                        <button className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
                            style={{ backgroundColor: mainColor }}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

// ==========================================
// FOOTER
// ==========================================
function FooterSection({ content, palette }: any) {
    const colors = getSafePalette(palette);
    const textColor = '#fff'; // Always dark bg for footer
    const bgColor = colors.primary === '#000000' ? '#111' : (palette.secondary || '#0B1120');

    return (
        <section className="py-20 px-8 text-white relative overflow-hidden" style={{ backgroundColor: bgColor }}>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <span className="w-8 h-8 rounded bg-white/20 flex items-center justify-center">N</span>
                        {content?.headline || 'Brand'}
                    </h2>
                    <p className="opacity-60 max-w-sm">
                        {content?.subheadline || 'Creating digital experiences that matter.'}
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-6 opacity-80">Platform</h4>
                    <ul className="space-y-4 opacity-60">
                        <li><button className="hover:text-white transition-colors">Solutions</button></li>
                        <li><button className="hover:text-white transition-colors">Pricing</button></li>
                        <li><button className="hover:text-white transition-colors">Integrations</button></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 opacity-80">Company</h4>
                    <ul className="space-y-4 opacity-60">
                        <li><button className="hover:text-white transition-colors">About</button></li>
                        <li><button className="hover:text-white transition-colors">Careers</button></li>
                        <li><button className="hover:text-white transition-colors">Contact</button></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between opacity-40 text-sm">
                <div>© {new Date().getFullYear()} All rights reserved.</div>
                <div className="flex gap-6">
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                </div>
            </div>
        </section>
    );
}

// ==========================================
// GENERIC FALLBACK
// ==========================================
function GenericSection({ content, palette, type }: any) {
    const colors = getSafePalette(palette);
    const textColor = colors.text;
    const isDark = type === 'footer';
    const bgColor = isDark ? colors.secondary : colors.background;

    return (
        <section className="py-20 px-8" style={{ backgroundColor: bgColor }}>
            <div className="max-w-4xl mx-auto text-center">
                <span className="uppercase tracking-widest text-xs font-bold opacity-50 mb-4 block"
                    style={{ color: isDark ? '#fff' : textColor }}>
                    {type}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: isDark ? '#fff' : textColor }}>
                    {content?.headline || type.toUpperCase()}
                </h2>
                <p className="text-lg opacity-80 mb-8" style={{ color: isDark ? '#fff' : textColor }}>
                    {content?.subheadline || (typeof content?.content === 'string' ? content.content : '')}
                </p>
            </div>
        </section>
    );
}
