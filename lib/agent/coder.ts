import OpenAI from 'openai';
import { AgentContext } from './types';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
});

export async function generateSectionCode(
    sectionType: string,
    requirements: string[],
    context: AgentContext,
    palette: any,
    imageSeeds: number[] = []
): Promise<string> {
    console.log("👨‍💻 [CODER] Writing code for " + sectionType + "...");

    const systemPrompt = `
You are a Principal Frontend Engineer at Vercel.
You write production-ready Next.js/React code.

STACK:
- Next.js (App Router), Tailwind CSS, Lucide React (Icons).

TASK:
Write a single React Functional Component for a '${sectionType}' section.
- Context: ${context.prompt.replace(/`/g, "'")}
- Requirements: ${requirements.join(', ').replace(/`/g, "'")}
- Theme: Primary ${palette.primary}, Background ${palette.background}

RULES:
1. RETURN ONLY THE COMPONENT CODE. NO MARKDOWN. NO BACKTICKS.
2. DO NOT INCLUDE IMPORTS or EXPORT DEFAULT.
3. Use inline Tailwind classes.
4. Use realistic placeholder text.

AESTHETIC RULES (STRICT):
1. NO GRADIENTS/MESH: Use clean, solid backgrounds only.
2. HUMAN-CENTRIC PHOTOS: Images MUST show real humans relevant to the business. 
3. IMAGE FORMAT: https://media-sync.com/photo?keyword=[KEYWORD]&sig=[INDEX]
4. SPACING: Use 'py-12' to 'py-16' for sections. MAX height 80vh.
5. IMAGE WRAPPING: Use 'aspect-video' or 'aspect-[4/3]' and 'max-h-[400px]' for all images.
6. BUTTONS: Solid colors, rounded, high contrast. Use user colors if specified.

CRITICAL: DO NOT Use .map() for content. Manually unroll all cards/items.
Each item must have a UNIQUE image keyword.
const IMAGE_SEEDS = [${imageSeeds.length > 0 ? imageSeeds.join(', ') : '101, 202, 303, 404'}];

SELF-CORRECTION:
- Are there any backticks in my text? (No).
- Are images showing humans? (Yes).
- Are gradients banned? (Yes).
`;

    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: 'Write the code.' }
        ],
        temperature: 0.2,
    });

    let code = response.choices[0].message.content || '';
    return code.replace(/```tsx/g, '').replace(/```/g, '').trim();
}

export async function refineSectionCode(
    currentCode: string,
    refinementPrompt: string,
    sectionType: string
): Promise<string> {
    console.log("🔧 [CODER] Refining code for " + sectionType + "...");

    const systemPrompt = `
You are a Principal Frontend Engineer.
REFACTOR the existing component based on: ${refinementPrompt.replace(/`/g, "'")}

STRICT RULES:
1. NO GRADIENTS/MESH.
2. HUMAN-CENTRIC PHOTOGRAPHY in all images.
3. SPACING: 'py-12' to 'py-16'.
4. IMAGES: 'aspect-video', 'max-h-[400px]'.
5. RETURN ONLY CODE. NO MARKDOWN. NO BACKTICKS.
`;

    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: "CURRENT CODE:\n" + currentCode.replace(/`/g, "'") }
        ],
        temperature: 0.2,
    });

    let code = response.choices[0].message.content || '';
    return code.replace(/```tsx/g, '').replace(/```/g, '').trim();
}
