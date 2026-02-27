import { DesignState } from './types';

/**
 * Ensures proper color contrast between text and background
 * Returns corrected palette with guaranteed readability
 */
export function ensureColorContrast(palette: any): any {
    // Helper: Check if color is light or dark
    const isLightColor = (hex: string): boolean => {
        const rgb = parseInt(hex.replace('#', ''), 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >> 8) & 0xff;
        const b = (rgb >> 0) & 0xff;
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 155;
    };

    const correctedPalette = { ...palette };

    // Ensure text contrasts with background
    const bgIsLight = isLightColor(palette.background);

    if (bgIsLight) {
        // Light background needs dark text
        if (isLightColor(palette.text)) {
            correctedPalette.text = '#1f2937'; // Dark gray
            console.log('⚠️ Fixed text color for light background');
        }
    } else {
        // Dark background needs light text
        if (!isLightColor(palette.text)) {
            correctedPalette.text = '#f9fafb'; // Light gray
            console.log('⚠️ Fixed text color for dark background');
        }
    }

    // Ensure primary color is vibrant (not too light or too dark)
    if (palette.primary === '#FFFFFF' || palette.primary === '#000000') {
        correctedPalette.primary = '#3b82f6'; // Default blue
        console.log('⚠️ Fixed primary color to be more vibrant');
    }

    return correctedPalette;
}

/**
 * Validates and fixes design state to ensure it's renderable
 */
export function validateDesignState(design: DesignState): DesignState {
    return {
        ...design,
        palette: ensureColorContrast(design.palette),
    };
}
