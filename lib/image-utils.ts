/**
 * Image utilities for loading images from Unsplash
 * Uses source.unsplash.com which doesn't require an API key
 */

export interface ImageConfig {
    searchTerm: string;
    width?: number;
    height?: number;
    quality?: number;
}

/**
 * Generate Unsplash image URL from search term
 * Uses source.unsplash.com/WIDTHxHEIGHT/?SEARCH_TERM
 */
export function getUnsplashImage(config: ImageConfig | string): string {
    if (typeof config === 'string') {
        // Simple string search term
        return `https://source.unsplash.com/1200x800/?${encodeURIComponent(config)}`;
    }

    const {
        searchTerm,
        width = 1200,
        height = 800,
    } = config;

    // Clean and encode the search term
    const cleanTerm = searchTerm
        .toLowerCase()
        .replace(/[^a-z0-9\s,]/g, '')
        .trim();

    return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(cleanTerm)}`;
}

/**
 * Get multiple images for a section
 */
export function getUnsplashImages(searchTerms: string[], width = 1200, height = 800): string[] {
    return searchTerms.map(term => getUnsplashImage({ searchTerm: term, width, height }));
}

/**
 * Get hero image (larger size)
 */
export function getHeroImage(searchTerm: string): string {
    return getUnsplashImage({
        searchTerm,
        width: 1920,
        height: 1080,
    });
}

/**
 * Get thumbnail image (smaller size)
 */
export function getThumbnailImage(searchTerm: string): string {
    return getUnsplashImage({
        searchTerm,
        width: 400,
        height: 300,
    });
}

/**
 * Get portfolio/project images (square)
 */
export function getPortfolioImage(searchTerm: string): string {
    return getUnsplashImage({
        searchTerm,
        width: 800,
        height: 800,
    });
}

/**
 * Get about section image (portrait)
 */
export function getAboutImage(searchTerm: string): string {
    return getUnsplashImage({
        searchTerm,
        width: 600,
        height: 800,
    });
}

/**
 * Fallback images by category
 */
export const FALLBACK_IMAGES = {
    hero: 'https://source.unsplash.com/1920x1080/?modern,technology',
    about: 'https://source.unsplash.com/600x800/?professional,office',
    portfolio: 'https://source.unsplash.com/800x800/?creative,design',
    features: 'https://source.unsplash.com/400x300/?innovation,tech',
    testimonials: 'https://source.unsplash.com/200x200/?person,professional',
    contact: 'https://source.unsplash.com/1200x600/?office,workspace',
    default: 'https://source.unsplash.com/1200x800/?modern,minimal',
};

/**
 * Get image with fallback
 */
export function getImageWithFallback(searchTerm: string | undefined, category: keyof typeof FALLBACK_IMAGES = 'default'): string {
    if (!searchTerm || searchTerm.trim() === '') {
        return FALLBACK_IMAGES[category];
    }
    return getUnsplashImage(searchTerm);
}
