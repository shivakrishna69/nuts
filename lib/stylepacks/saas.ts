import { StylePack } from './types';

export const saasStylePack: StylePack = {
    industry: 'saas',
    displayName: 'SaaS',

    heroPatterns: [
        { id: 'hero-dashboard-preview', name: 'Dashboard Preview', description: 'Product screenshot with headline', density: 'balanced' },
        { id: 'hero-split-features', name: 'Split with Features', description: 'Left text, right feature list', density: 'balanced' },
        { id: 'hero-video-demo', name: 'Video Demo', description: 'Product demo video background', density: 'minimal' },
        { id: 'hero-bento-integrations', name: 'Bento Integrations', description: 'Grid showing integrations', density: 'rich' },
        { id: 'hero-centered-cta', name: 'Centered CTA', description: 'Bold headline with trial CTA', density: 'minimal' },
        { id: 'hero-animated-mockup', name: 'Animated Mockup', description: 'Animated product interface', density: 'balanced' },
        { id: 'hero-social-proof', name: 'Social Proof Hero', description: 'Logos + testimonial + CTA', density: 'rich' },
        { id: 'hero-comparison', name: 'Before/After Comparison', description: 'Problem vs solution split', density: 'balanced' }
    ],

    sectionPatterns: [
        { id: 'features-grid-icons', name: 'Features Grid', description: '3-column feature grid with icons', density: 'balanced' },
        { id: 'integrations-logos', name: 'Integrations Showcase', description: 'Logo grid of integrations', density: 'balanced' },
        { id: 'pricing-tiers', name: 'Pricing Tiers', description: '3-tier pricing comparison', density: 'balanced' },
        { id: 'testimonials-carousel', name: 'Testimonials Carousel', description: 'Customer quotes carousel', density: 'minimal' },
        { id: 'cta-trial', name: 'Free Trial CTA', description: 'Prominent trial signup section', density: 'minimal' },
        { id: 'how-it-works', name: 'How It Works', description: 'Step-by-step process', density: 'balanced' },
        { id: 'dashboard-showcase', name: 'Dashboard Showcase', description: 'Product screenshots grid', density: 'rich' },
        { id: 'stats-metrics', name: 'Stats & Metrics', description: 'Key numbers and achievements', density: 'minimal' }
    ],

    contentModules: [
        { id: 'features', name: 'Features', priority: 'required', description: 'Product capabilities' },
        { id: 'integrations', name: 'Integrations', priority: 'recommended', description: 'Third-party integrations' },
        { id: 'pricing', name: 'Pricing', priority: 'required', description: 'Pricing tiers' },
        { id: 'testimonials', name: 'Testimonials', priority: 'recommended', description: 'Customer reviews' },
        { id: 'cta', name: 'CTA', priority: 'required', description: 'Trial or demo signup' },
        { id: 'how-it-works', name: 'How It Works', priority: 'optional', description: 'Product walkthrough' }
    ],

    visualCues: {
        typographyTone: 'modern',
        spacingDensity: 'comfortable',
        photographyPreference: ['product screenshots', 'dashboard interfaces', 'team collaboration', 'data visualization'],
        iconStyle: 'outlined'
    },

    imageQueries: [
        'dashboard interface clean', 'analytics charts graphs', 'team collaboration workspace', 'mobile app interface',
        'data visualization modern', 'saas product screenshot', 'cloud computing abstract', 'api integration diagram',
        'productivity tools interface', 'project management board', 'customer support dashboard', 'reporting analytics',
        'automation workflow', 'security shield icon', 'scalability growth chart', 'modern office workspace',
        'laptop coding screen', 'team meeting video call', 'notification interface', 'settings panel ui'
    ],

    colorPalettes: [
        { name: 'Tech Blue', primary: '#3B82F6', secondary: '#1E40AF', accent: '#60A5FA', background: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', description: 'Professional and trustworthy' },
        { name: 'Purple Gradient', primary: '#8B5CF6', secondary: '#6D28D9', accent: '#A78BFA', background: '#FAFAF9', surface: '#FFFFFF', text: '#1C1917', description: 'Creative and modern' },
        { name: 'Green Growth', primary: '#10B981', secondary: '#059669', accent: '#34D399', background: '#F0FDF4', surface: '#FFFFFF', text: '#064E3B', description: 'Growth-focused' },
        { name: 'Dark Mode', primary: '#60A5FA', secondary: '#3B82F6', accent: '#93C5FD', background: '#0F172A', surface: '#1E293B', text: '#F1F5F9', description: 'Modern dark theme' }
    ],

    avoid: ['restaurant-menu-list', 'ecommerce-product-grid', 'blog-article-layout', 'portfolio-case-studies']
};
