import { StyleContext } from '../stylepacks/types';
import { getStylePack, selectStyleContext } from '../stylepacks';

/**
 * Style Retrieval System
 * Deterministic selection of style context based on prompt and website type
 */

/**
 * Generate a deterministic seed from prompt, website type, and timestamp
 */
export function generateSeed(prompt: string, websiteType: string, timestamp: number): number {
    // Round timestamp to minute for some variation but not too much
    const roundedTime = Math.floor(timestamp / 60000);

    // Create hash from combined string
    const combined = `${prompt}|${websiteType}|${roundedTime}`;
    let hash = 0;

    for (let i = 0; i < combined.length; i++) {
        const char = combined.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }

    return Math.abs(hash);
}

/**
 * Infer website type from prompt if not explicitly provided
 */
export function inferWebsiteType(prompt: string): string {
    const lower = prompt.toLowerCase();

    // Restaurant keywords
    if (lower.match(/restaurant|dining|food|menu|chef|cuisine|cafe|bistro|eatery/)) {
        return 'restaurant';
    }

    // SaaS keywords
    if (lower.match(/saas|software|platform|dashboard|analytics|tool|app|api/)) {
        return 'saas';
    }

    // E-commerce keywords
    if (lower.match(/shop|store|ecommerce|e-commerce|product|cart|buy|sell/)) {
        return 'ecommerce';
    }

    // Healthcare keywords
    if (lower.match(/clinic|hospital|doctor|medical|health|dental|therapy|patient/)) {
        return 'clinic';
    }

    // Real estate keywords
    if (lower.match(/real estate|property|homes|apartments|listings|realtor/)) {
        return 'real_estate';
    }

    // Agency keywords
    if (lower.match(/agency|marketing|creative|design studio|consulting/)) {
        return 'agency';
    }

    // Portfolio keywords
    if (lower.match(/portfolio|designer|developer|freelance|personal site/)) {
        return 'portfolio';
    }

    // Event keywords
    if (lower.match(/event|conference|wedding|party|festival|concert/)) {
        return 'event';
    }

    // Blog keywords
    if (lower.match(/blog|article|news|magazine|publication/)) {
        return 'blog';
    }

    // Default to SaaS
    return 'saas';
}

/**
 * Retrieve style context for generation
 */
export function retrieveStyleContext(
    prompt: string,
    websiteType?: string,
    sectionCount: number = 5
): StyleContext {
    // Determine website type
    const finalWebsiteType = websiteType || inferWebsiteType(prompt);

    console.log(`🎨 Style Retrieval: ${finalWebsiteType} (${websiteType ? 'explicit' : 'inferred'})`);

    // Get style pack
    const stylePack = getStylePack(finalWebsiteType);

    // Generate deterministic seed
    const seed = generateSeed(prompt, finalWebsiteType, Date.now());

    console.log(`🎲 Generated seed: ${seed}`);

    // Select style context
    const styleContext = selectStyleContext(stylePack, seed, sectionCount);

    console.log(`✅ Style Context:`, {
        industry: styleContext.industry,
        heroPattern: styleContext.heroPattern.id,
        sectionPatterns: styleContext.sectionPatterns.map(p => p.id),
        palette: styleContext.paletteDirection.name,
        imageQueryCount: styleContext.imageQueries.length
    });

    return styleContext;
}
