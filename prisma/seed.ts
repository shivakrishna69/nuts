import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // Clear existing blueprints
    await prisma.sectionBlueprint.deleteMany();
    console.log('✅ Cleared existing blueprints');

    // Seed Hero Section Blueprints
    const heroBlueprints = [
        {
            type: 'hero',
            name: 'Centered Hero with CTA',
            tags: ['centered', 'simple', 'cta'],
            style: 'modern',
            industry: 'general',
            layoutType: 'centered',
            schemaJSON: JSON.stringify({
                structure: 'centered',
                defaultContent: {
                    headline: 'Build Amazing Products Faster',
                    subheadline: 'The modern platform for teams who want to ship quality products without the complexity.',
                    ctaPrimary: 'Get Started Free',
                    ctaSecondary: 'View Demo',
                },
                styleOptions: {
                    alignment: 'center',
                    backgroundType: 'gradient',
                },
            }),
        },
        {
            type: 'hero',
            name: 'Split Hero with Image',
            tags: ['split', 'image', 'modern'],
            style: 'modern',
            industry: 'saas',
            layoutType: 'split',
            schemaJSON: JSON.stringify({
                structure: 'split',
                defaultContent: {
                    headline: 'Transform Your Workflow',
                    subheadline: 'Streamline operations and boost productivity with our intelligent automation platform.',
                    ctaPrimary: 'Start Free Trial',
                    features: ['No credit card required', '14-day free trial', 'Cancel anytime'],
                },
                styleOptions: {
                    imagePosition: 'right',
                    backgroundType: 'solid',
                },
            }),
        },
        {
            type: 'hero',
            name: 'Glass Hero with Video',
            tags: ['glass', 'video', 'premium'],
            style: 'glass',
            industry: 'saas',
            layoutType: 'centered',
            schemaJSON: JSON.stringify({
                structure: 'centered-glass',
                defaultContent: {
                    headline: 'The Future of Work',
                    subheadline: 'Experience the next generation of productivity tools designed for modern teams.',
                    ctaPrimary: 'Watch Demo',
                },
                styleOptions: {
                    backgroundType: 'video',
                    glassEffect: true,
                },
            }),
        },
        {
            type: 'hero',
            name: 'Minimal Hero',
            tags: ['minimal', 'clean', 'simple'],
            style: 'minimal',
            industry: 'portfolio',
            layoutType: 'centered',
            schemaJSON: JSON.stringify({
                structure: 'minimal-centered',
                defaultContent: {
                    headline: 'Designer & Developer',
                    subheadline: 'Creating beautiful digital experiences that make a difference.',
                    ctaPrimary: 'View Work',
                },
                styleOptions: {
                    backgroundType: 'solid',
                    spacing: 'large',
                },
            }),
        },
        {
            type: 'hero',
            name: 'Premium Gradient Hero',
            tags: ['gradient', 'premium', 'bold'],
            style: 'premium',
            industry: 'saas',
            layoutType: 'centered',
            schemaJSON: JSON.stringify({
                structure: 'gradient-centered',
                defaultContent: {
                    headline: 'Elevate Your Business',
                    subheadline: 'Premium solutions for ambitious companies ready to scale.',
                    ctaPrimary: 'Get Started',
                    ctaSecondary: 'Learn More',
                },
                styleOptions: {
                    backgroundType: 'gradient',
                    gradientDirection: 'diagonal',
                },
            }),
        },
    ];

    // Seed Features Section Blueprints
    const featuresBlueprints = [
        {
            type: 'features',
            name: 'Grid Features 3-Column',
            tags: ['grid', '3-column', 'icons'],
            style: 'modern',
            industry: 'general',
            layoutType: 'grid',
            schemaJSON: JSON.stringify({
                structure: 'grid-3',
                defaultContent: {
                    headline: 'Everything you need',
                    subheadline: 'All the tools and features to help you succeed.',
                    features: [
                        { icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed and performance' },
                        { icon: '🔒', title: 'Secure by Default', description: 'Enterprise-grade security built-in' },
                        { icon: '🎨', title: 'Beautiful Design', description: 'Stunning interfaces that users love' },
                        { icon: '📊', title: 'Analytics', description: 'Deep insights into your data' },
                        { icon: '🔄', title: 'Auto Sync', description: 'Keep everything in sync automatically' },
                        { icon: '🌐', title: 'Global CDN', description: 'Fast delivery worldwide' },
                    ],
                },
                styleOptions: {
                    columns: 3,
                    cardStyle: 'elevated',
                },
            }),
        },
        {
            type: 'features',
            name: 'Bento Grid Features',
            tags: ['bento', 'modern', 'asymmetric'],
            style: 'modern',
            industry: 'saas',
            layoutType: 'bento',
            schemaJSON: JSON.stringify({
                structure: 'bento-grid',
                defaultContent: {
                    headline: 'Powerful Features',
                    features: [
                        { size: 'large', title: 'AI-Powered', description: 'Smart automation that learns from your workflow' },
                        { size: 'medium', title: 'Real-time Collaboration', description: 'Work together seamlessly' },
                        { size: 'medium', title: 'Advanced Analytics', description: 'Data-driven insights' },
                        { size: 'small', title: 'API Access', description: 'Full API access' },
                    ],
                },
                styleOptions: {
                    layout: 'asymmetric',
                    cardStyle: 'glass',
                },
            }),
        },
        {
            type: 'features',
            name: 'Timeline Features',
            tags: ['timeline', 'process', 'steps'],
            style: 'modern',
            industry: 'agency',
            layoutType: 'timeline',
            schemaJSON: JSON.stringify({
                structure: 'timeline',
                defaultContent: {
                    headline: 'Our Process',
                    subheadline: 'How we bring your vision to life',
                    steps: [
                        { number: '01', title: 'Discovery', description: 'We learn about your goals and challenges' },
                        { number: '02', title: 'Strategy', description: 'We craft a tailored approach' },
                        { number: '03', title: 'Execution', description: 'We bring the plan to life' },
                        { number: '04', title: 'Launch', description: 'We deploy and optimize' },
                    ],
                },
                styleOptions: {
                    orientation: 'vertical',
                    lineStyle: 'solid',
                },
            }),
        },
    ];

    // Seed Pricing Section Blueprints
    const pricingBlueprints = [
        {
            type: 'pricing',
            name: 'Three-Tier Pricing Cards',
            tags: ['cards', '3-tier', 'popular'],
            style: 'modern',
            industry: 'saas',
            layoutType: 'cards',
            schemaJSON: JSON.stringify({
                structure: 'cards-3',
                defaultContent: {
                    headline: 'Simple, Transparent Pricing',
                    subheadline: 'Choose the plan that fits your needs',
                    plans: [
                        {
                            name: 'Starter',
                            price: '$29',
                            period: '/month',
                            description: 'Perfect for individuals',
                            features: ['5 Projects', '10GB Storage', 'Email Support', 'Basic Analytics'],
                            cta: 'Start Free Trial',
                        },
                        {
                            name: 'Professional',
                            price: '$99',
                            period: '/month',
                            description: 'For growing teams',
                            features: ['Unlimited Projects', '100GB Storage', 'Priority Support', 'Advanced Analytics', 'Custom Integrations'],
                            cta: 'Start Free Trial',
                            popular: true,
                        },
                        {
                            name: 'Enterprise',
                            price: 'Custom',
                            period: '',
                            description: 'For large organizations',
                            features: ['Unlimited Everything', 'Dedicated Support', 'SLA Guarantee', 'Custom Development', 'On-premise Option'],
                            cta: 'Contact Sales',
                        },
                    ],
                },
                styleOptions: {
                    cardStyle: 'elevated',
                    highlightPopular: true,
                },
            }),
        },
        {
            type: 'pricing',
            name: 'Comparison Table',
            tags: ['table', 'comparison', 'detailed'],
            style: 'modern',
            industry: 'saas',
            layoutType: 'table',
            schemaJSON: JSON.stringify({
                structure: 'comparison-table',
                defaultContent: {
                    headline: 'Compare Plans',
                    plans: ['Free', 'Pro', 'Enterprise'],
                    features: [
                        { name: 'Projects', values: ['3', 'Unlimited', 'Unlimited'] },
                        { name: 'Storage', values: ['1GB', '100GB', 'Unlimited'] },
                        { name: 'Team Members', values: ['1', '10', 'Unlimited'] },
                        { name: 'Support', values: ['Community', 'Email', 'Dedicated'] },
                    ],
                },
                styleOptions: {
                    tableStyle: 'bordered',
                },
            }),
        },
    ];

    // Seed Testimonials Section Blueprints
    const testimonialsBlueprints = [
        {
            type: 'testimonials',
            name: 'Grid Testimonials',
            tags: ['grid', 'cards', 'avatars'],
            style: 'modern',
            industry: 'general',
            layoutType: 'grid',
            schemaJSON: JSON.stringify({
                structure: 'grid-3',
                defaultContent: {
                    headline: 'Loved by thousands',
                    subheadline: 'See what our customers have to say',
                    testimonials: [
                        {
                            quote: 'This product has transformed how we work. Absolutely game-changing!',
                            author: 'Sarah Johnson',
                            role: 'CEO, TechCorp',
                            avatar: '👩‍💼',
                        },
                        {
                            quote: 'The best investment we made this year. ROI was immediate.',
                            author: 'Michael Chen',
                            role: 'CTO, StartupXYZ',
                            avatar: '👨‍💻',
                        },
                        {
                            quote: 'Incredible support team and amazing features. Highly recommended!',
                            author: 'Emily Rodriguez',
                            role: 'Product Manager, BigCo',
                            avatar: '👩‍🎨',
                        },
                    ],
                },
                styleOptions: {
                    columns: 3,
                    showAvatars: true,
                },
            }),
        },
    ];

    // Seed CTA Section Blueprints
    const ctaBlueprints = [
        {
            type: 'cta',
            name: 'Centered CTA with Gradient',
            tags: ['centered', 'gradient', 'bold'],
            style: 'premium',
            industry: 'general',
            layoutType: 'centered',
            schemaJSON: JSON.stringify({
                structure: 'centered-gradient',
                defaultContent: {
                    headline: 'Ready to get started?',
                    subheadline: 'Join thousands of teams already using our platform',
                    ctaPrimary: 'Start Free Trial',
                    ctaSecondary: 'Contact Sales',
                },
                styleOptions: {
                    backgroundType: 'gradient',
                    padding: 'large',
                },
            }),
        },
    ];

    // Seed Footer Section Blueprints
    const footerBlueprints = [
        {
            type: 'footer',
            name: 'Comprehensive Footer',
            tags: ['links', 'social', 'newsletter'],
            style: 'modern',
            industry: 'general',
            layoutType: 'multi-column',
            schemaJSON: JSON.stringify({
                structure: 'multi-column',
                defaultContent: {
                    brand: 'NUTS',
                    tagline: 'Build amazing websites with AI',
                    columns: [
                        { title: 'Product', links: ['Features', 'Pricing', 'Security', 'Roadmap'] },
                        { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
                        { title: 'Resources', links: ['Documentation', 'Help Center', 'Community', 'Contact'] },
                        { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Licenses'] },
                    ],
                    social: ['Twitter', 'LinkedIn', 'GitHub', 'Discord'],
                    copyright: '© 2024 NUTS. All rights reserved.',
                },
                styleOptions: {
                    columns: 4,
                    showNewsletter: true,
                },
            }),
        },
    ];

    // Insert all blueprints
    const allBlueprints = [
        ...heroBlueprints,
        ...featuresBlueprints,
        ...pricingBlueprints,
        ...testimonialsBlueprints,
        ...ctaBlueprints,
        ...footerBlueprints,
    ];

    for (const blueprint of allBlueprints) {
        await prisma.sectionBlueprint.create({ data: blueprint });
    }

    console.log(`✅ Created ${allBlueprints.length} section blueprints`);
    console.log('🎉 Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
