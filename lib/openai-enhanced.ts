import OpenAI from 'openai';
import { GenerationRequest } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export interface AIDesignResponse {
  sections: Array<{
    type: string;
    content: Record<string, any>;
    images?: string[];
  }>;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  metadata: {
    industry: string;
    tone: string;
    targetAudience: string;
  };
}

/**
 * Generate a completely new AI-powered design
 */
export async function generateAIDesign(request: GenerationRequest): Promise<AIDesignResponse> {
  const { prompt, websiteType, style, sections } = request;

  console.log('🤖 Calling OpenAI API...');
  console.log('📝 Prompt:', prompt);
  console.log('🏢 Type:', websiteType);
  console.log('🎭 Style:', style);

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a world-class web designer with expertise in modern UI/UX, color theory, typography, and visual design.

CRITICAL MISSION: Generate UNIQUE, CREATIVE, and VISUALLY STUNNING website designs that EXACTLY match the user's requirements.

CORE PRINCIPLES:
1. **BE CREATIVE** - Every design should be unique and innovative
2. **FOLLOW INSTRUCTIONS EXACTLY** - If user says "white background", use white background
3. **BE SPECIFIC** - Generate real, detailed content, not generic placeholders
4. **MATCH THE INDUSTRY** - Design should reflect the specific business type
5. **USE VARIETY** - Different layouts, colors, styles for each generation

DESIGN RULES:
- If user mentions specific colors (e.g., "white background", "blue theme"), USE THEM EXACTLY
- If user says "simple", create a clean, minimal design with lots of white space
- If user says "modern", use gradients, shadows, and contemporary styling
- If user mentions specific layouts (e.g., "left image, right text"), FOLLOW IT PRECISELY
- Generate realistic, industry-appropriate content

IMAGE SEARCH TERMS:
- Be VERY specific with Unsplash search terms
- Match the industry (e.g., for clinic: "modern hospital interior", "medical equipment", "doctor patient consultation")
- Use high-quality, professional search terms

RETURN FORMAT: Valid JSON only, no markdown, no code blocks`,
        },
        {
          role: 'user',
          content: `Generate a ${websiteType} website with ${style} style.

USER'S EXACT REQUEST: "${prompt}"

SECTIONS TO GENERATE: ${sections.join(', ')}

CRITICAL INSTRUCTIONS:
1. Read the user's prompt word-by-word and follow EVERY instruction
2. If they mention colors, layouts, or specific styles - USE THEM EXACTLY
3. Generate UNIQUE content specific to "${websiteType}"
4. Create DIFFERENT designs each time - vary layouts, colors, spacing
5. Use professional, engaging copy that matches the industry
6. Provide specific Unsplash search terms for high-quality images

EXAMPLE for clinic:
- Colors: Clean whites, medical blues, trust-building greens
- Content: "Expert Medical Care You Can Trust", "Board-Certified Physicians", "State-of-the-Art Facilities"
- Images: "modern medical clinic interior", "doctor consultation room", "healthcare technology"

Return JSON:
{
  "sections": [
    {
      "type": "hero",
      "content": {
        "layout": "split-left" | "split-right" | "centered",
        "headline": "Specific, compelling headline for ${websiteType}",
        "subheadline": "Detailed value proposition...",
        "ctaPrimary": "Action button text",
        "ctaSecondary": "Secondary action"
      },
      "images": ["specific unsplash search term"]
    },
    {
      "type": "about",
      "content": {
        "layout": "image-left" | "image-right" | "centered",
        "headline": "About headline",
        "description": "Detailed about description...",
        "stats": [
          {"label": "Stat name", "value": "Number"},
          {"label": "Another stat", "value": "Number"}
        ],
        "cta": "Learn more"
      },
      "images": ["relevant search term"]
    }
  ],
  "palette": {
    "primary": "#hex - MUST match user's color requests if specified",
    "secondary": "#hex",
    "accent": "#hex",
    "background": "#hex - USE #FFFFFF if user wants white background",
    "text": "#hex"
  },
  "typography": {
    "headingFont": "Professional Google Font",
    "bodyFont": "Readable Google Font"
  },
  "metadata": {
    "industry": "${websiteType}",
    "tone": "professional/friendly/modern",
    "targetAudience": "who this is for"
  }
}

LAYOUT OPTIONS:
- Hero section: "split-left" (text left, image right), "split-right" (text right, image left), "centered" (centered text, background image)
- About section: "image-left", "image-right", "centered"
- If user specifies layout in prompt (e.g., "text on left, image on right"), use the appropriate layout value

REMEMBER: Follow the user's EXACT requirements. If they say "white background", use #FFFFFF. If they say "simple design", use minimal styling. If they say "text on left", use layout: "split-left". BE CREATIVE but FOLLOW INSTRUCTIONS!`,
        },
      ],
      temperature: 1.2, // Increased for more creativity and variation
      max_tokens: 4000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    console.log('📦 Raw AI Response:', content.substring(0, 200) + '...');

    // Clean up the response - remove markdown code blocks if present
    const cleanedContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    // Parse JSON
    const aiDesign = JSON.parse(cleanedContent);

    console.log('✅ AI design parsed successfully!');
    console.log(`   Generated ${aiDesign.sections?.length || 0} sections`);

    return aiDesign;

  } catch (error) {
    console.error('❌ OpenAI API Error:', error);
    throw new Error(`AI generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}


export interface RefineRequest {
  currentDesign: any;
  refinementPrompt: string;
}

export async function refineDesign(request: RefineRequest): Promise<AIDesignResponse> {
  console.log('🔄 Refining design with AI...');
  console.log('📝 Refinement:', request.refinementPrompt);

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a world-class web designer who LISTENS to client feedback and makes EXACT changes requested.

CRITICAL MISSION: Modify the existing design PRECISELY according to the user's refinement request.

REFINEMENT RULES:
1. **LISTEN CAREFULLY** - Read the user's request word-by-word
2. **MAKE EXACT CHANGES** - If they say "white background", change palette.background to #FFFFFF
3. **PRESERVE WHAT WORKS** - Only change what the user asks to change
4. **BE SPECIFIC** - Apply changes precisely as requested
5. **LAYOUT CONTROL** - If user asks for layout changes, update the 'layout' field in section content ("split-left", "split-right", "centered")
6. **IMAGE STYLES** - If user says "wavy image", add 'imageStyle': 'wavy' to content

Examples of Layout Changes:
- "move text to left" -> set section content.layout = "split-left"
- "put image on left" -> set section content.layout = "split-right"
- "center everything" -> set section content.layout = "centered"
- "wavy images" -> set section content.imageStyle = "wavy"

RETURN FORMAT: Valid JSON only, no markdown, no code blocks`,
        },
        {
          role: 'user',
          content: `CURRENT DESIGN:
${JSON.stringify(request.currentDesign, null, 2)}

USER'S REFINEMENT REQUEST: "${request.refinementPrompt}"

INSTRUCTIONS:
1. Read the refinement request carefully
2. Identify EXACTLY what needs to change
3. Apply those changes PRECISELY
4. Keep everything else the same (unless implied by the change)
5. Return the COMPLETE modified design

EXAMPLES:
- If user says "white background" → Change palette.background to "#FFFFFF"
- If user says "text left, image right" → Change hero section content.layout to "split-left"
- If user says "wavy images" → Add "imageStyle": "wavy" to sections with images

Return the COMPLETE modified design JSON with the requested changes applied.`,
        },
      ],
      temperature: 0.7, // Lower temperature for more precise modifications
      max_tokens: 4000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const cleanedContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const refinedDesign = JSON.parse(cleanedContent);
    return refinedDesign;

  } catch (error) {
    console.error('❌ Refinement failed:', error);
    throw error;
  }
}

/**
 * Get Unsplash image URL from search term
 */
export function getUnsplashImageUrl(searchTerm: string, width = 1200, height = 800): string {
  const cleanTerm = searchTerm.toLowerCase().replace(/[^a-z0-9\s,]/g, '').trim();
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(cleanTerm)}`;
}
