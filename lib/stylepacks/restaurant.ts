import { StylePack } from './types';

/**
 * Restaurant Style Pack
 * Curated layouts, content modules, and visual guidance for restaurant websites
 */
export const restaurantStylePack: StylePack = {
    industry: 'restaurant',
    displayName: 'Restaurant',

    // 8 Hero Patterns
    heroPatterns: [
        {
            id: 'hero-fullscreen-dining',
            name: 'Fullscreen Dining Experience',
            description: 'Full-bleed hero with large food photography, centered text overlay',
            density: 'minimal'
        },
        {
            id: 'hero-split-chef',
            name: 'Split Layout with Chef',
            description: 'Left: headline + CTA, Right: chef portrait or kitchen action',
            density: 'balanced'
        },
        {
            id: 'hero-bento-menu',
            name: 'Bento Grid Menu Preview',
            description: 'Asymmetric grid showing signature dishes + headline',
            density: 'rich'
        },
        {
            id: 'hero-video-ambiance',
            name: 'Video Ambiance',
            description: 'Background video of restaurant interior with overlay text',
            density: 'minimal'
        },
        {
            id: 'hero-centered-reservation',
            name: 'Centered with Reservation CTA',
            description: 'Centered headline with prominent reservation button',
            density: 'minimal'
        },
        {
            id: 'hero-carousel-dishes',
            name: 'Signature Dishes Carousel',
            description: 'Auto-rotating carousel of hero dishes with captions',
            density: 'rich'
        },
        {
            id: 'hero-minimal-elegant',
            name: 'Minimal Elegant',
            description: 'Clean typography-focused hero with subtle food accent image',
            density: 'minimal'
        },
        {
            id: 'hero-dark-moody',
            name: 'Dark Moody Atmosphere',
            description: 'Dark background with dramatic food photography lighting',
            density: 'balanced'
        }
    ],

    // 12 Section Patterns
    sectionPatterns: [
        {
            id: 'menu-grid-categories',
            name: 'Menu Grid by Category',
            description: '3-4 column grid showing menu categories with images',
            density: 'balanced'
        },
        {
            id: 'menu-list-pricing',
            name: 'Menu List with Pricing',
            description: 'Elegant list layout with dish names, descriptions, prices',
            density: 'balanced'
        },
        {
            id: 'specials-carousel',
            name: "Chef's Specials Carousel",
            description: 'Horizontal scrolling carousel of daily/seasonal specials',
            density: 'rich'
        },
        {
            id: 'gallery-masonry',
            name: 'Gallery Masonry',
            description: 'Pinterest-style masonry grid of food & ambiance photos',
            density: 'rich'
        },
        {
            id: 'gallery-grid-square',
            name: 'Gallery Square Grid',
            description: 'Uniform square grid of curated restaurant photos',
            density: 'balanced'
        },
        {
            id: 'reviews-cards',
            name: 'Reviews Cards',
            description: 'Customer reviews with star ratings and platform badges',
            density: 'balanced'
        },
        {
            id: 'booking-form-inline',
            name: 'Inline Reservation Form',
            description: 'Date/time/party size form with instant availability',
            density: 'minimal'
        },
        {
            id: 'location-map-hours',
            name: 'Location with Map',
            description: 'Embedded map + address + hours + contact info',
            density: 'balanced'
        },
        {
            id: 'about-chef-story',
            name: 'Chef Story Split',
            description: 'Chef biography with portrait, culinary philosophy',
            density: 'balanced'
        },
        {
            id: 'delivery-cta-banner',
            name: 'Delivery CTA Banner',
            description: 'Prominent delivery/takeout call-to-action section',
            density: 'minimal'
        },
        {
            id: 'events-private-dining',
            name: 'Events & Private Dining',
            description: 'Showcase private dining options and event hosting',
            density: 'balanced'
        },
        {
            id: 'wine-cocktails-list',
            name: 'Wine & Cocktails Menu',
            description: 'Beverage menu with descriptions and pairings',
            density: 'balanced'
        }
    ],

    // Content Modules
    contentModules: [
        {
            id: 'menu',
            name: 'Menu Highlights',
            priority: 'required',
            description: 'Showcase signature dishes and menu categories'
        },
        {
            id: 'specials',
            name: "Chef's Specials",
            priority: 'recommended',
            description: 'Daily or seasonal special offerings'
        },
        {
            id: 'reservations',
            name: 'Reservations',
            priority: 'required',
            description: 'Booking form or reservation CTA'
        },
        {
            id: 'gallery',
            name: 'Gallery',
            priority: 'recommended',
            description: 'Food photography and restaurant ambiance'
        },
        {
            id: 'reviews',
            name: 'Reviews',
            priority: 'recommended',
            description: 'Customer testimonials and ratings'
        },
        {
            id: 'location',
            name: 'Location + Hours',
            priority: 'required',
            description: 'Address, map, operating hours, contact'
        },
        {
            id: 'delivery',
            name: 'Delivery CTA',
            priority: 'optional',
            description: 'Online ordering or delivery options'
        },
        {
            id: 'about',
            name: 'About Chef',
            priority: 'optional',
            description: 'Chef biography and culinary philosophy'
        },
        {
            id: 'events',
            name: 'Private Events',
            priority: 'optional',
            description: 'Event hosting and private dining'
        }
    ],

    // Visual Cues
    visualCues: {
        typographyTone: 'elegant',
        spacingDensity: 'spacious',
        photographyPreference: [
            'high-quality food photography',
            'moody atmospheric lighting',
            'close-up plating details',
            'restaurant interior ambiance',
            'chef in action'
        ],
        iconStyle: 'minimal'
    },

    // 30 Image Queries
    imageQueries: [
        'fine dining plating elegant',
        'restaurant interior moody lighting',
        'chef preparing dish kitchen',
        'cocktail bar dark atmosphere',
        'food photography overhead',
        'gourmet dish presentation',
        'restaurant ambiance candlelight',
        'wine glass dining table',
        'sushi plating artistic',
        'pasta dish close up',
        'steak grilled perfection',
        'dessert plating chocolate',
        'seafood fresh platter',
        'salad fresh ingredients',
        'bread artisan bakery',
        'coffee espresso latte art',
        'restaurant patio outdoor',
        'bar counter bottles',
        'chef portrait professional',
        'kitchen stainless steel',
        'dining room elegant',
        'table setting fine dining',
        'food ingredients fresh',
        'cooking flame action',
        'wine cellar bottles',
        'brunch breakfast spread',
        'tapas small plates',
        'burger gourmet craft',
        'pizza wood fired',
        'restaurant exterior night'
    ],

    // 6 Color Palettes
    colorPalettes: [
        {
            name: 'Charcoal & Gold',
            primary: '#D4AF37',
            secondary: '#2C2C2C',
            accent: '#C9A961',
            background: '#1A1A1A',
            surface: '#2A2A2A',
            text: '#F5F5F5',
            description: 'Luxurious and sophisticated'
        },
        {
            name: 'Warm Neutrals',
            primary: '#8B6F47',
            secondary: '#E8DCC4',
            accent: '#A0826D',
            background: '#F9F6F1',
            surface: '#FFFFFF',
            text: '#3E3E3E',
            description: 'Inviting and comfortable'
        },
        {
            name: 'Deep Green & Cream',
            primary: '#2C5F2D',
            secondary: '#F4EFE6',
            accent: '#97BC62',
            background: '#FAFAF8',
            surface: '#FFFFFF',
            text: '#1F1F1F',
            description: 'Fresh and organic'
        },
        {
            name: 'Burgundy & Beige',
            primary: '#6B2737',
            secondary: '#E8D5C4',
            accent: '#9B4A5A',
            background: '#F5F0EB',
            surface: '#FFFFFF',
            text: '#2A2A2A',
            description: 'Classic and refined'
        },
        {
            name: 'Navy & Copper',
            primary: '#B87333',
            secondary: '#1C3144',
            accent: '#D4A574',
            background: '#0F1B2A',
            surface: '#1A2A3A',
            text: '#E5E5E5',
            description: 'Modern and bold'
        },
        {
            name: 'Minimal Monochrome',
            primary: '#000000',
            secondary: '#FFFFFF',
            accent: '#666666',
            background: '#FAFAFA',
            surface: '#FFFFFF',
            text: '#1A1A1A',
            description: 'Clean and contemporary'
        }
    ],

    // Patterns to Avoid
    avoid: [
        'portfolio-case-study-grid',
        'saas-feature-comparison-table',
        'ecommerce-product-carousel',
        'dashboard-analytics-cards',
        'blog-article-list',
        'pricing-tier-cards'
    ]
};
