let OpenAI: any = null;
let openai: any = null;

try {
    // Try to import OpenAI - it's optional
    OpenAI = require('openai').default;

    if (process.env.OPENAI_API_KEY && OpenAI) {
        openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
    }
} catch (error) {
    console.log('OpenAI package not available or not configured');
}

export interface EnhancedPromptAnalysis {
    industry: string;
    tone: 'professional' | 'casual' | 'luxury' | 'playful' | 'minimal';
    targetAudience: string;
    keyFeatures: string[];
    colorScheme: {
        primary: string;
        secondary: string;
        accent: string;
    };
    designStyle: 'modern' | 'minimal' | 'premium' | 'luxury' | 'glass' | 'dark' | 'neo-brutal' | 'corporate';
    sections: string[];
    uniqueSellingPoints: string[];
    contentSuggestions: {
        headline: string;
        subheadline: string;
        cta: string;
    };
}

/**
 * Analyze a prompt using OpenAI to extract detailed design requirements
 */
export async function analyzePromptWithAI(prompt: string): Promise<EnhancedPromptAnalysis | null> {
    if (!openai) {
        console.log('OpenAI not configured, using basic analysis');
        return null;
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: `You are an expert web designer and UX analyst. Analyze website prompts and extract detailed design requirements.
          
Return a JSON object with:
- industry: the business industry (saas, agency, ecommerce, restaurant, clinic, etc.)
- tone: the communication tone (professional, casual, luxury, playful, minimal)
- targetAudience: who the website is for
- keyFeatures: array of 3-5 key features to highlight
- colorScheme: { primary, secondary, accent } as hex colors that match the brand
- designStyle: modern, minimal, premium, luxury, glass, dark, neo-brutal, or corporate
- sections: array of sections needed (hero, features, pricing, testimonials, cta, faq, contact, footer)
- uniqueSellingPoints: array of 2-3 USPs
- contentSuggestions: { headline, subheadline, cta } with compelling copy

Make the design modern, premium, and tailored to the specific business.`,
                },
                {
                    role: 'user',
                    content: `Analyze this website prompt and provide design requirements:\n\n"${prompt}"`,
                },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.7,
        });

        const analysis = JSON.parse(completion.choices[0].message.content || '{}');
        return analysis as EnhancedPromptAnalysis;
    } catch (error) {
        console.error('OpenAI analysis failed:', error);
        return null;
    }
}

/**
 * Generate enhanced section content using OpenAI
 */
export async function generateSectionContent(
    sectionType: string,
    industry: string,
    tone: string,
    context: string
): Promise<any> {
    if (!openai) {
        return null;
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: `You are a professional copywriter creating premium website content. Generate compelling, modern content for website sections.
          
Return JSON with appropriate fields for the section type:
- hero: { headline, subheadline, ctaPrimary, ctaSecondary }
- features: { headline, subheadline, features: [{ title, description, icon }] }
- pricing: { headline, subheadline, plans: [{ name, price, period, features, cta }] }
- testimonials: { headline, testimonials: [{ quote, author, role, company }] }
- cta: { headline, subheadline, cta }
- footer: { brand, tagline, columns: [{ title, links }], copyright }

Make it professional, engaging, and tailored to the ${industry} industry with a ${tone} tone.`,
                },
                {
                    role: 'user',
                    content: `Generate ${sectionType} section content for: ${context}`,
                },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.8,
        });

        return JSON.parse(completion.choices[0].message.content || '{}');
    } catch (error) {
        console.error('Content generation failed:', error);
        return null;
    }
}

/**
 * Generate design variations using OpenAI
 */
export async function generateDesignVariations(
    basePrompt: string,
    count: number = 3
): Promise<Array<{ style: string; palette: any; description: string }>> {
    if (!openai) {
        return [];
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: `You are a creative web designer. Generate ${count} distinct design variations for a website.
          
Return JSON array with ${count} variations, each containing:
- style: design style name (modern, minimal, premium, luxury, glass, dark, neo-brutal, corporate)
- palette: { primary, secondary, accent, background, text } as hex colors
- description: brief description of what makes this variation unique

Make each variation distinctly different and modern.`,
                },
                {
                    role: 'user',
                    content: `Generate ${count} design variations for: "${basePrompt}"`,
                },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.9,
        });

        const result = JSON.parse(completion.choices[0].message.content || '{}');
        return result.variations || [];
    } catch (error) {
        console.error('Variation generation failed:', error);
        return [];
    }
}

export { openai };
