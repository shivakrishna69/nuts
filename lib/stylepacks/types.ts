/**
 * Industry Style Pack System - Type Definitions
 * Defines curated style guidance for each website type
 */

export interface LayoutPattern {
    id: string;
    name: string;
    description: string;
    density: 'minimal' | 'balanced' | 'rich';
}

export interface ContentModule {
    id: string;
    name: string;
    priority: 'required' | 'recommended' | 'optional';
    description: string;
}

export interface VisualCues {
    typographyTone: 'elegant' | 'modern' | 'bold' | 'minimal' | 'playful' | 'professional';
    spacingDensity: 'tight' | 'comfortable' | 'spacious';
    photographyPreference: string[];
    iconStyle: 'outlined' | 'filled' | 'duotone' | 'minimal';
}

export interface ColorPaletteDirection {
    name: string;
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    description: string;
}

export interface StylePack {
    industry: string;
    displayName: string;

    // Layout patterns (8+ each)
    heroPatterns: LayoutPattern[];
    sectionPatterns: LayoutPattern[];

    // Content modules specific to industry
    contentModules: ContentModule[];

    // Visual guidance
    visualCues: VisualCues;

    // Image keywords for this industry (15-30)
    imageQueries: string[];

    // Color palette directions (5-8)
    colorPalettes: ColorPaletteDirection[];

    // Patterns to avoid for this industry
    avoid: string[];
}

export interface StyleContext {
    industry: string;
    heroPattern: LayoutPattern;
    sectionPatterns: LayoutPattern[];
    paletteDirection: ColorPaletteDirection;
    imageQueries: string[];
    contentModules: ContentModule[];
    seed: number;
}

export interface LayoutSignature {
    heroPattern: string;
    sectionPatterns: string[];
    sectionOrder: string;
    timestamp: number;
    hash: string;
}
