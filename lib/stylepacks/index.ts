import { restaurantStylePack } from './restaurant';
import { saasStylePack } from './saas';
import { StylePack, StyleContext, LayoutPattern } from './types';

// Placeholder style packs (can be expanded later)
const ecommerceStylePack: StylePack = {
    industry: 'ecommerce',
    displayName: 'E-commerce',
    heroPatterns: [
        { id: 'hero-product-showcase', name: 'Product Showcase', description: 'Featured product with CTA', density: 'balanced' },
        { id: 'hero-collection-grid', name: 'Collection Grid', description: 'Product grid hero', density: 'rich' },
        { id: 'hero-lifestyle-image', name: 'Lifestyle Image', description: 'Lifestyle photography with overlay', density: 'minimal' },
        { id: 'hero-sale-banner', name: 'Sale Banner', description: 'Promotional banner hero', density: 'minimal' },
        { id: 'hero-video-product', name: 'Product Video', description: 'Product demo video', density: 'balanced' },
        { id: 'hero-split-category', name: 'Split Category', description: 'Two category showcases', density: 'balanced' },
        { id: 'hero-carousel-products', name: 'Product Carousel', description: 'Rotating product carousel', density: 'rich' },
        { id: 'hero-minimal-product', name: 'Minimal Product', description: 'Single product focus', density: 'minimal' }
    ],
    sectionPatterns: [
        { id: 'products-grid', name: 'Product Grid', description: '3-4 column product grid', density: 'balanced' },
        { id: 'categories-showcase', name: 'Categories', description: 'Category navigation', density: 'balanced' },
        { id: 'featured-collection', name: 'Featured Collection', description: 'Curated product collection', density: 'rich' },
        { id: 'reviews-products', name: 'Product Reviews', description: 'Customer reviews', density: 'balanced' },
        { id: 'cart-cta', name: 'Cart CTA', description: 'Shopping cart call-to-action', density: 'minimal' },
        { id: 'shipping-info', name: 'Shipping Info', description: 'Shipping and returns', density: 'minimal' }
    ],
    contentModules: [
        { id: 'products', name: 'Products', priority: 'required', description: 'Product showcase' },
        { id: 'categories', name: 'Categories', priority: 'required', description: 'Product categories' },
        { id: 'reviews', name: 'Reviews', priority: 'recommended', description: 'Customer reviews' },
        { id: 'cart', name: 'Cart CTA', priority: 'required', description: 'Shopping cart' }
    ],
    visualCues: { typographyTone: 'modern', spacingDensity: 'comfortable', photographyPreference: ['product photography', 'lifestyle shots'], iconStyle: 'outlined' },
    imageQueries: ['product photography white background', 'lifestyle product use', 'ecommerce banner', 'shopping cart icon', 'product detail close up'],
    colorPalettes: [
        { name: 'Clean White', primary: '#000000', secondary: '#FFFFFF', accent: '#3B82F6', background: '#FFFFFF', surface: '#F9FAFB', text: '#111827', description: 'Clean and minimal' }
    ],
    avoid: ['restaurant-menu', 'saas-dashboard', 'blog-articles']
};

const clinicStylePack: StylePack = {
    industry: 'clinic',
    displayName: 'Clinic / Healthcare',
    heroPatterns: [
        { id: 'hero-trust-centered', name: 'Trust Centered', description: 'Centered headline with trust badges', density: 'minimal' },
        { id: 'hero-split-doctor', name: 'Split with Doctor', description: 'Doctor portrait with services', density: 'balanced' },
        { id: 'hero-appointment-cta', name: 'Appointment CTA', description: 'Prominent booking CTA', density: 'minimal' },
        { id: 'hero-facility-tour', name: 'Facility Tour', description: 'Clinic interior showcase', density: 'balanced' },
        { id: 'hero-services-grid', name: 'Services Grid', description: 'Service categories grid', density: 'rich' },
        { id: 'hero-patient-care', name: 'Patient Care Focus', description: 'Patient-centered messaging', density: 'minimal' },
        { id: 'hero-video-testimonial', name: 'Video Testimonial', description: 'Patient testimonial video', density: 'balanced' },
        { id: 'hero-emergency-contact', name: 'Emergency Contact', description: 'Emergency info prominent', density: 'minimal' }
    ],
    sectionPatterns: [
        { id: 'services-cards', name: 'Services Cards', description: 'Medical services grid', density: 'balanced' },
        { id: 'team-doctors', name: 'Medical Team', description: 'Doctor profiles', density: 'balanced' },
        { id: 'appointment-booking', name: 'Appointment Booking', description: 'Online booking form', density: 'minimal' },
        { id: 'patient-testimonials', name: 'Patient Testimonials', description: 'Patient reviews', density: 'balanced' },
        { id: 'insurance-accepted', name: 'Insurance Accepted', description: 'Insurance providers', density: 'minimal' },
        { id: 'location-hours', name: 'Location & Hours', description: 'Clinic location and hours', density: 'minimal' }
    ],
    contentModules: [
        { id: 'services', name: 'Services', priority: 'required', description: 'Medical services' },
        { id: 'team', name: 'Medical Team', priority: 'recommended', description: 'Doctor profiles' },
        { id: 'appointments', name: 'Appointments', priority: 'required', description: 'Booking system' },
        { id: 'testimonials', name: 'Testimonials', priority: 'recommended', description: 'Patient reviews' }
    ],
    visualCues: { typographyTone: 'professional', spacingDensity: 'comfortable', photographyPreference: ['medical professional', 'clinic interior', 'patient care'], iconStyle: 'outlined' },
    imageQueries: ['doctor professional portrait', 'clinic interior modern', 'medical equipment', 'patient consultation', 'healthcare team'],
    colorPalettes: [
        { name: 'Medical Blue', primary: '#0EA5E9', secondary: '#0369A1', accent: '#38BDF8', background: '#F0F9FF', surface: '#FFFFFF', text: '#0C4A6E', description: 'Trustworthy medical' }
    ],
    avoid: ['restaurant-menu', 'ecommerce-products', 'portfolio-projects']
};

const portfolioStylePack: StylePack = {
    industry: 'portfolio',
    displayName: 'Portfolio',
    heroPatterns: [
        { id: 'hero-minimal-name', name: 'Minimal Name', description: 'Simple name and title', density: 'minimal' },
        { id: 'hero-split-work', name: 'Split with Work', description: 'Intro + featured work', density: 'balanced' },
        { id: 'hero-fullscreen-project', name: 'Fullscreen Project', description: 'Hero project showcase', density: 'minimal' },
        { id: 'hero-bento-skills', name: 'Bento Skills', description: 'Skills grid layout', density: 'rich' },
        { id: 'hero-video-showreel', name: 'Video Showreel', description: 'Work showreel video', density: 'balanced' },
        { id: 'hero-carousel-work', name: 'Work Carousel', description: 'Project carousel', density: 'rich' },
        { id: 'hero-split-portrait', name: 'Split Portrait', description: 'Portrait + bio', density: 'balanced' },
        { id: 'hero-animated-text', name: 'Animated Text', description: 'Kinetic typography', density: 'minimal' }
    ],
    sectionPatterns: [
        { id: 'projects-grid', name: 'Projects Grid', description: 'Work grid layout', density: 'balanced' },
        { id: 'projects-masonry', name: 'Projects Masonry', description: 'Masonry project grid', density: 'rich' },
        { id: 'about-bio', name: 'About Bio', description: 'Personal biography', density: 'balanced' },
        { id: 'skills-list', name: 'Skills List', description: 'Skills and tools', density: 'minimal' },
        { id: 'testimonials-clients', name: 'Client Testimonials', description: 'Client reviews', density: 'balanced' },
        { id: 'contact-form', name: 'Contact Form', description: 'Contact form', density: 'minimal' }
    ],
    contentModules: [
        { id: 'portfolio', name: 'Portfolio', priority: 'required', description: 'Work showcase' },
        { id: 'about', name: 'About', priority: 'recommended', description: 'Personal bio' },
        { id: 'contact', name: 'Contact', priority: 'required', description: 'Contact form' }
    ],
    visualCues: { typographyTone: 'bold', spacingDensity: 'spacious', photographyPreference: ['portfolio work', 'case studies', 'design mockups'], iconStyle: 'minimal' },
    imageQueries: ['ux design portfolio', 'web design mockup', 'mobile app interface', 'branding identity', 'graphic design work'],
    colorPalettes: [
        { name: 'Monochrome', primary: '#000000', secondary: '#FFFFFF', accent: '#666666', background: '#FAFAFA', surface: '#FFFFFF', text: '#1A1A1A', description: 'Clean minimal' }
    ],
    avoid: ['restaurant-menu', 'ecommerce-products', 'clinic-services']
};

// Style pack registry
const stylePacks: Record<string, StylePack> = {
    restaurant: restaurantStylePack,
    saas: saasStylePack,
    ecommerce: ecommerceStylePack,
    clinic: clinicStylePack,
    portfolio: portfolioStylePack,
    // Aliases
    healthcare: clinicStylePack,
    agency: portfolioStylePack, // Use portfolio as base for now
    real_estate: ecommerceStylePack, // Use ecommerce as base for now
    event: restaurantStylePack, // Use restaurant as base for now
    blog: portfolioStylePack, // Use portfolio as base for now
    dashboard: saasStylePack // Use saas as base for now
};

/**
 * Get style pack for a website type
 */
export function getStylePack(websiteType: string): StylePack {
    const normalized = websiteType.toLowerCase().replace(/[^a-z_]/g, '_');
    return stylePacks[normalized] || stylePacks.saas; // Default to SaaS
}

/**
 * Get all available website types
 */
export function getAllWebsiteTypes(): string[] {
    return Object.keys(stylePacks);
}

/**
 * Select random items from array using seed
 */
function seededRandom(seed: number, max: number): number {
    const x = Math.sin(seed++) * 10000;
    return Math.floor((x - Math.floor(x)) * max);
}

/**
 * Select style context from style pack using seed
 */
export function selectStyleContext(stylePack: StylePack, seed: number, sectionCount: number = 5): StyleContext {
    // Select 1 hero pattern
    const heroIndex = seededRandom(seed, stylePack.heroPatterns.length);
    const heroPattern = stylePack.heroPatterns[heroIndex];

    // Select section patterns (ensure variety)
    const sectionPatterns: LayoutPattern[] = [];
    const usedIndices = new Set<number>();
    for (let i = 0; i < Math.min(sectionCount, stylePack.sectionPatterns.length); i++) {
        let index = seededRandom(seed + i + 100, stylePack.sectionPatterns.length);
        // Avoid duplicates
        let attempts = 0;
        while (usedIndices.has(index) && attempts < 10) {
            index = seededRandom(seed + i + 100 + attempts, stylePack.sectionPatterns.length);
            attempts++;
        }
        usedIndices.add(index);
        sectionPatterns.push(stylePack.sectionPatterns[index]);
    }

    // Select 1 color palette
    const paletteIndex = seededRandom(seed + 200, stylePack.colorPalettes.length);
    const paletteDirection = stylePack.colorPalettes[paletteIndex];

    // Select 6-12 image queries
    const imageQueryCount = 6 + seededRandom(seed + 300, 7); // 6-12
    const imageQueries: string[] = [];
    for (let i = 0; i < imageQueryCount && i < stylePack.imageQueries.length; i++) {
        const index = seededRandom(seed + 400 + i, stylePack.imageQueries.length);
        if (!imageQueries.includes(stylePack.imageQueries[index])) {
            imageQueries.push(stylePack.imageQueries[index]);
        }
    }

    // Get required and recommended content modules
    const contentModules = stylePack.contentModules.filter(
        m => m.priority === 'required' || m.priority === 'recommended'
    );

    return {
        industry: stylePack.industry,
        heroPattern,
        sectionPatterns,
        paletteDirection,
        imageQueries,
        contentModules,
        seed
    };
}
