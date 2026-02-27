import { StyleType, WebsiteType } from '@/lib/types';

/**
 * Generate a color palette based on style
 */
export function generatePalette(style: string): any {
    const palettes: Record<string, any> = {
        modern: {
            primary: '#3B82F6',
            secondary: '#8B5CF6',
            accent: '#06B6D4',
            background: '#FFFFFF',
            text: '#1F2937',
        },
        minimal: {
            primary: '#000000',
            secondary: '#6B7280',
            accent: '#3B82F6',
            background: '#FFFFFF',
            text: '#111827',
        },
        luxury: {
            primary: '#B8860B',
            secondary: '#000000',
            accent: '#FFD700',
            background: '#FAFAFA',
            text: '#1A1A1A',
        },
        dark: {
            primary: '#8B5CF6',
            secondary: '#EC4899',
            accent: '#06B6D4',
            background: '#0F172A',
            text: '#F1F5F9',
        },
        corporate: {
            primary: '#1E40AF',
            secondary: '#64748B',
            accent: '#0EA5E9',
            background: '#FFFFFF',
            text: '#334155',
        },
    };

    return palettes[style] || palettes.modern;
}

/**
 * Generate typography based on style
 */
export function generateTypography(style: string): any {
    const typographies: Record<string, any> = {
        modern: {
            headingFont: 'Inter',
            bodyFont: 'Inter',
            scale: 1.25,
        },
        minimal: {
            headingFont: 'Helvetica',
            bodyFont: 'Helvetica',
            scale: 1.2,
        },
        luxury: {
            headingFont: 'Playfair Display',
            bodyFont: 'Lato',
            scale: 1.3,
        },
        dark: {
            headingFont: 'Poppins',
            bodyFont: 'Poppins',
            scale: 1.25,
        },
        corporate: {
            headingFont: 'Roboto',
            bodyFont: 'Roboto',
            scale: 1.2,
        },
    };

    return typographies[style] || typographies.modern;
}

/**
 * Generate section-specific styles
 */
export function generateSectionStyles(sectionType: string, palette: any, variantIndex: number): any {
    const baseStyles = {
        backgroundColor: palette.background,
        color: palette.text,
    };

    // Section-specific style overrides
    const sectionStyles: Record<string, any> = {
        hero: {
            ...baseStyles,
            background: `linear-gradient(135deg, ${palette.primary}10, ${palette.accent}10)`,
        },
        cta: {
            ...baseStyles,
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`,
            color: '#FFFFFF',
        },
        footer: {
            ...baseStyles,
            backgroundColor: '#1F2937',
            color: '#F3F4F6',
        },
    };

    return sectionStyles[sectionType] || baseStyles;
}
