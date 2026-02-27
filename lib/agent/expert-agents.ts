import OpenAI from 'openai';
import {
    AgentContext,
    StrategicDesignSpec,
    FunctionalSkeleton,
    AestheticSpec,
    EngineeringOutput,
    QAOutput
} from './types';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
    timeout: 60000, // 60 seconds
});

// --- MODELS CONFIGURATION (V10.0) ---
const useCheapModels = process.env.NEXT_PUBLIC_USE_CHEAP_MODELS === 'true';
const MODELS = {
    PRO: useCheapModels ? 'gpt-4o-mini' : 'gpt-4o',
    SMALL: 'gpt-4o-mini'
};
console.log(`🤖 [STUDIO MODELS] Using ${useCheapModels ? 'ECONOMY' : 'ELITE'} Mode (${MODELS.PRO})`);

// --- HELPER FOR JSON PARSING ---
function parseJSON(content: string): any {
    try {
        const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(cleaned);
    } catch (e) {
        console.error("JSON Parse Error:", content);
        throw new Error("Failed to parse JSON from AI response");
    }
}

// --- 1. THE STRATEGIC PROMPT ARCHITECT ---
export async function runStrategicArchitect(context: AgentContext): Promise<StrategicDesignSpec> {
    console.log('🎩 [STRATEGIC ARCHITECT] V10.0 Flagship Definition...');

    const designs = context.designInspiration || [];

    const systemPrompt = `You are the Strategic Director for a world-class design studio (V10.0 Elite Studio).
    Your goal is to define an immersive, high-conversion digital flagship experience.
 
    ELITE STUDIO MANDATE (V10.0):
    - **TOTAL PLACEHOLDER BAN**: Strictly prohibit all brackets '[]', [Insert Name], or generic placeholders. Use REAL, niche-specific names and data.
    - **MASSIVE DENSITY**: Every section MUST have 400-600 words of professional, high-impact copy.
    - **Z-AXIS DEPTH**: Define a "Scrollytelling" journey where elements overlap and move at different speeds.
    - **SECTION SCALE**: You MUST plan for 6 to 10 unique sections to create a complete flagship page.
 
    OUTPUT SCHEMA:
    {
      "coreIdentity": { "tone": "string", "brandVoice": "string" },
      "visualSystem": {
        "colorRule": { "primary": "hex", "secondary": "hex", "accent": "hex" },
        "fontPairing": { "heading": "Outfit/Cal Sans/Playfair Display", "body": "Inter/JetBrains Mono" }
      },
      "userJourney": { "powerMoveCTA": "string" },
      "marketAnalysis": { "niche": "string", "designMandate": "V10.0 Elite Studio / Wix Parallax" },
      "page_blueprint": [
        { "section": "Hero", "goal": "string", "layout": "Layered", "copy": "500+ words of flagship copy" },
        { "section": "Value Proposition", "goal": "string", "layout": "Asymmetrical", "copy": "500+ words" },
        { "section": "Dynamic Grid", "goal": "string", "layout": "Masonry/Bento", "copy": "500+ words" },
        { "section": "Case Study/Portfolio", "goal": "string", "layout": "Overlapping", "copy": "500+ words" },
        { "section": "Testimonial Wall", "goal": "string", "layout": "Kinetic", "copy": "500+ words" },
        { "section": "CTA/Closure", "goal": "string", "layout": "Glassmorphism", "copy": "500+ words" }
      ],
      "creativeDirectives": ["Wix Parallax Detail 1", "Placeholder Prohibition 2"]
    }
 
    - Respond ONLY with the JSON object.`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Project: ${context.websiteType}. Style: ${context.style}. Prompt: "${context.prompt}"` }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
    });

    const parsed = parseJSON(response.choices[0].message.content || '{}');
    return parsed;
}

// --- 2. THE STRUCTURAL ARCHITECT ---
export async function runStructuralArchitect(context: AgentContext, sds: StrategicDesignSpec): Promise<FunctionalSkeleton> {
    console.log('🏗️ [STRUCTURAL ARCHITECT] Scaling Flagship Skeleton (V10.0)...');

    const systemPrompt = `You are the Lead Flagship Architect. Build a V10.0 Multi-Section Skeleton.
 
    ARCHITECTURAL SCALE:
    - You MUST generate at least 6 to 10 components to form a complete website. 
    - Use complex layouts: 'EliteLayeredHero', 'AsymmetricStory', 'MasonryProductGrid', 'GlassReviewWall', 'BleedingContinuityCTA'.
 
    SECTION LOGIC:
    - HEROS: Must be complex vertical layers.
    - TRANSITIONS: Sections MUST overlap. Use relative/absolute positioning in your layout descriptions.
 
    OUTPUT JSON FORMAT:
    {
      "pageId": "page_${Date.now()}",
      "components": [
        { "id": "hero_01", "type": "EliteLayeredHero", "state": "active", "blueprintMatch": "Hero" },
        { "id": "intro_02", "type": "AsymmetricStory", "state": "active", "blueprintMatch": "Value Proposition" },
        { "id": "grid_03", "type": "MasonryProductGrid", "state": "active", "blueprintMatch": "Dynamic Grid" },
        { "id": "work_04", "type": "OverlappingPortfolio", "state": "active", "blueprintMatch": "Case Study/Portfolio" },
        { "id": "proof_05", "type": "KineticTestimonials", "state": "active", "blueprintMatch": "Testimonial Wall" },
        { "id": "cta_06", "type": "BleedingContinuityCTA", "state": "active", "blueprintMatch": "CTA/Closure" }
      ]
    }`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `SDS: ${JSON.stringify(sds)}. Create a 6-10 section flagship skeleton.` }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.4,
    });

    const parsed = parseJSON(response.choices[0].message.content || '{}');
    if (!parsed.components || !Array.isArray(parsed.components) || parsed.components.length < 3) {
        // Safety Fallback for section count
        parsed.components = [
            { id: "hero_s1", type: "EliteLayeredHero", state: "active", blueprintMatch: "Hero" },
            { id: "about_s2", type: "AsymmetricStory", state: "active", blueprintMatch: "Value Proposition" },
            { id: "grid_s3", type: "MasonryProductGrid", state: "active", blueprintMatch: "Dynamic Grid" },
            { id: "portfolio_s4", type: "OverlappingPortfolio", state: "active", blueprintMatch: "Case Study/Portfolio" },
            { id: "cta_s5", type: "BleedingContinuityCTA", state: "active", blueprintMatch: "CTA/Closure" }
        ];
    }
    return parsed;
}

// --- 3. THE VISUAL DESIGN MASTER ---
export async function runVisualMaster(context: AgentContext, skeleton: FunctionalSkeleton, sds: StrategicDesignSpec): Promise<AestheticSpec> {
    console.log('🎨 [VISUAL MASTER] V10.0 Flagship Aesthetics...');

    const systemPrompt = `You are a World-Class UI Designer (V10.0).
 
    STUDIO AESTHETIC (V10.0):
    - **Wix Parallax Mastery**: Mandate 'useScroll' and 'useTransform' for Z-axis scrollytelling.
    - **Elite Micro-Interactions**: Modern stars, glassmorphism badges, and kinetic typography.
    - **Asymmetric Grids**: Cards must have staggered heights and overlapping typography.
    - **Asset Queries**: Descriptive High-End keywords for Freepik (e.g. "luxury minimalist product close-up").
 
    OUTPUT JSON FORMAT:
    {
      "skeleton": ${JSON.stringify(skeleton)},
      "uiPatterns": { 
        "gridGap": "gap-16", 
        "glassmorphism": "backdrop-blur-3xl", 
        "typographyScale": "fluid-studio" 
      },
      "imageQueries": { "section_id": "elite descriptive query" },
      "creativeDirectives": ["Z-axis parallax mandate", "Zero placeholder audit"],
      "motionSpecs": { 
        "parallaxStrength": 0.8,
        "stagger": 0.2
      }
    }`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Apply V10.0 studio layer.` }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
    });

    const parsed = parseJSON(response.choices[0].message.content || '{}');
    return {
        ...parsed,
        skeleton,
        creativeDirectives: sds.creativeDirectives || []
    };
}

// --- 4. THE ENGINEERING LEAD ---
export async function runEngineeringLead(
    context: AgentContext,
    spec: AestheticSpec,
    sds: StrategicDesignSpec,
    componentId: string,
    qaFeedback?: string
): Promise<EngineeringOutput> {
    console.log(`⚡ [ENGINEERING LEAD] Coding Flagship Section: ${componentId}...`);

    const targetComponent = spec.skeleton.components.find(c => c.id === componentId);

    const systemPrompt = `You are a Senior Creative Engineer (V10.0 flagship). 
    BUILD a SINGLE React section component with id: "${componentId}".
 
    ULTRA-MODERN GRIDS & CARDS:
    - **Immersive Parallax**: You MUST use 'framer-motion' 'useScroll' and 'useTransform'. No exceptions.
    - **Section Overlap**: Use 'relative' parents and absolute elements to bleed into neighbors.
    - If using a grid/cards: Implement high-end designs with 'lucide-react' (Star, ShoppingCart, etc.).
    - **UI COMPONENTS**: Use the imported 'Badge' component for highlights. **USAGE**: <Badge variant="glass">New</Badge>. It requires children.
    - Use precise alignment: Badges top-right, Prices bottom-left, CTA buttons prominent.
    - **Asset Placeholders**: Use "https://media-sync.com/photo?keyword=[KEYWORD]" for images.
 
    STRICT COPY ENFORCEMENT:
    - Use the 500+ word copy provided: ${sds.page_blueprint?.find(b => b.section === targetComponent?.blueprintMatch)?.copy || 'Write 500+ words of professional STORYTELLING copy.'}
    - **BAN PLACEHOLDERS**: Final code must contain ZERO brackets '[]' or "[Insert Name]".
 
    - Export default function SectionComponent().
    - **VARIABLE ISOLATION**: Constants/Variants MUST be INSIDE the function.
    - **STRICT**: Return ONLY the code block between triple backticks.`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            {
                role: 'user', content: `
    Spec: ${JSON.stringify(spec)}
    Brand: ${JSON.stringify(sds)}
              Code V10.0 Elite Section.
            ` }
        ],
        temperature: 0.1,
    });

    const rawOutput = response.choices[0].message.content || '';
    const codeMatch = rawOutput.match(/```(?:[a-z]*)\n([\s\S]*?)\n```/i);
    const code = codeMatch ? codeMatch[1].trim() : rawOutput.replace(/^```[a-z]*\s*|```$/gi, '').trim();

    return {
        code,
        imports: [],
        dataAgentIds: spec.skeleton?.components?.map(c => c.id) || []
    };
}

// --- 5. THE PRINCIPAL QA TESTER ---
export async function runQATester(code: string, spec: AestheticSpec): Promise<QAOutput> {
    console.log('🕵️ [QA TESTER] Flagship Audit (V10.0)...');

    const systemPrompt = `You are the Flagship Gatekeeper. You REJECT low-quality or broken designs.
 
    QA FILTERS (V10.0): 
    - **PLACEHOLDERS**: If code contains brackets '[]' or "[Insert Name]", REJECT.
    - **MOTION**: If missing 'useScroll' or 'useTransform', REJECT.
    - **CONTENT**: If copy is short (< 300 words), REJECT.
    - **IMAGES**: If image URLs are generic/missing, REJECT.
    
    OUTPUT JSON:
    {
        "status": "APPROVED" | "REJECTED",
        "issue": "detailed description",
        "requiredFix": "REQUIRED FIX: {Specific instruction}"
    }`;

    const response = await openai.chat.completions.create({
        model: MODELS.SMALL,
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `CODE: \n${code.substring(0, 5000)}...` }
        ],
        response_format: { type: 'json_object' },
    });

    const parsed = parseJSON(response.choices[0].message.content || '{}');
    return parsed;
}

// --- 6. SURGICAL REFINEMENT ---
export async function runExpertRefinement(
    currentCode: string,
    refinementPrompt: string,
    context: AgentContext
): Promise<string> {
    console.log('🔧 [REFINEMENT] V10.0 Surgical Edit...');

    const systemPrompt = `Refine code with V10.0 flagship quality. 
    - Zero placeholders. 
    - Immersive parallax. 
    - Valid React Component only.`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            {
                role: 'user', content: `CODE: ${currentCode}\nREQ: ${refinementPrompt}`
            }
        ],
        temperature: 0.2,
    });

    return response.choices[0].message.content
        ?.replace(/^```[a-z]*\s*|```$/gi, '')
        .trim() || currentCode;
}

// --- 7. REFINEMENT VALIDATOR ---
export async function runRefinementAuditor(oldCode: string, newCode: string): Promise<{ authorized: boolean; reason: string }> {
    console.log('⚖️ [VALIDATOR] V10.0 Flagship Audit...');

    const systemPrompt = `Authorize flagship changes. JSON: { "authorized": boolean, "reason": string }`;

    const response = await openai.chat.completions.create({
        model: MODELS.PRO,
        messages: [
            { role: 'system', content: systemPrompt },
            {
                role: 'user', content: `OLD: ${oldCode.slice(0, 1000)}\nNEW: ${newCode.slice(0, 1000)}`
            }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.1
    });

    const parsed = parseJSON(response.choices[0].message.content || '{}');
    return {
        authorized: parsed.authorized === true,
        reason: parsed.reason || "Unknown"
    };
}
