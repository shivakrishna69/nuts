import { DesignSpec } from '../design-spec';
import { LayoutSignature } from '../stylepacks/types';

/**
 * Layout Diversity Enforcement System
 * Prevents repetitive layouts across variants and generations
 */

// In-memory storage for last 5 layout signatures
const layoutHistory: LayoutSignature[] = [];
const MAX_HISTORY = 5;

/**
 * Generate a layout signature hash from a DesignSpec
 */
export function generateLayoutSignature(spec: DesignSpec): LayoutSignature {
    const heroSection = spec.sections.find(s => s.type?.toLowerCase() === 'hero');
    const heroPattern = heroSection?.layoutPattern || 'unknown';

    const sectionPatterns = spec.sections
        .filter(s => s.type?.toLowerCase() !== 'hero')
        .map(s => s.layoutPattern || s.type)
        .sort();

    const sectionOrder = spec.sections.map(s => s.type).join('-');

    // Create a simple hash
    const hashString = `${heroPattern}|${sectionPatterns.join(',')}|${sectionOrder}`;
    const hash = hashString.split('').reduce((acc, char) => {
        return ((acc << 5) - acc) + char.charCodeAt(0);
    }, 0).toString(36);

    return {
        heroPattern,
        sectionPatterns,
        sectionOrder,
        timestamp: Date.now(),
        hash
    };
}

/**
 * Check if variants within a generation are diverse enough
 */
export function checkVariantDiversity(variants: DesignSpec[]): boolean {
    if (variants.length < 2) return true;

    const heroPatterns = new Set<string>();
    const signatures = new Set<string>();

    for (const variant of variants) {
        const sig = generateLayoutSignature(variant);
        heroPatterns.add(sig.heroPattern);
        signatures.add(sig.hash);
    }

    // All variants must have different hero patterns
    if (heroPatterns.size !== variants.length) {
        console.log('⚠️ Variant diversity check failed: duplicate hero patterns');
        return false;
    }

    // All variants should have unique signatures
    if (signatures.size !== variants.length) {
        console.log('⚠️ Variant diversity check failed: duplicate layout signatures');
        return false;
    }

    return true;
}

/**
 * Enforce diversity across variants by modifying layoutPatterns
 */
export function enforceVariantDiversity(
    variants: DesignSpec[],
    availableHeroPatterns: string[],
    availableSectionPatterns: string[]
): DesignSpec[] {
    if (variants.length === 0) return variants;

    console.log('🔧 Enforcing variant diversity...');

    const usedHeroPatterns = new Set<string>();
    const result: DesignSpec[] = [];

    for (let i = 0; i < variants.length; i++) {
        const variant = JSON.parse(JSON.stringify(variants[i])); // Deep clone

        // Find hero section
        const heroIndex = variant.sections.findIndex((s: any) => s.type?.toLowerCase() === 'hero');

        if (heroIndex !== -1) {
            let currentHeroPattern = variant.sections[heroIndex].layoutPattern;

            // If hero pattern is already used, pick a different one
            if (usedHeroPatterns.has(currentHeroPattern)) {
                const availablePatterns = availableHeroPatterns.filter(p => !usedHeroPatterns.has(p));
                if (availablePatterns.length > 0) {
                    const newPattern = availablePatterns[i % availablePatterns.length];
                    variant.sections[heroIndex].layoutPattern = newPattern;
                    currentHeroPattern = newPattern;
                    console.log(`  Variant ${i + 1}: Changed hero from duplicate to ${newPattern}`);
                }
            }

            usedHeroPatterns.add(currentHeroPattern);
        }

        // Vary section order slightly for each variant
        if (i > 0 && variant.sections.length > 3) {
            // Swap two non-hero sections
            const nonHeroIndices = variant.sections
                .map((s: any, idx: number) => ({ s, idx }))
                .filter(({ s }: any) => s.type?.toLowerCase() !== 'hero' && s.type?.toLowerCase() !== 'footer')
                .map(({ idx }: any) => idx);

            if (nonHeroIndices.length >= 2) {
                const idx1 = nonHeroIndices[0];
                const idx2 = nonHeroIndices[1];
                [variant.sections[idx1], variant.sections[idx2]] = [variant.sections[idx2], variant.sections[idx1]];
                console.log(`  Variant ${i + 1}: Swapped section order`);
            }
        }

        result.push(variant);
    }

    return result;
}

/**
 * Check if a layout signature matches any in recent history
 */
export function checkHistoricalDiversity(signature: LayoutSignature): boolean {
    const isDuplicate = layoutHistory.some(hist => hist.hash === signature.hash);

    if (isDuplicate) {
        console.log('⚠️ Layout matches recent history:', signature.hash);
        return false;
    }

    return true;
}

/**
 * Store a layout signature in history
 */
export function storeLayoutSignature(signature: LayoutSignature): void {
    layoutHistory.unshift(signature);

    // Keep only last 5
    if (layoutHistory.length > MAX_HISTORY) {
        layoutHistory.pop();
    }

    console.log(`📝 Stored layout signature. History size: ${layoutHistory.length}`);
}

/**
 * Get layout history (for debugging)
 */
export function getLayoutHistory(): LayoutSignature[] {
    return [...layoutHistory];
}

/**
 * Clear layout history (for testing)
 */
export function clearLayoutHistory(): void {
    layoutHistory.length = 0;
    console.log('🗑️ Cleared layout history');
}
