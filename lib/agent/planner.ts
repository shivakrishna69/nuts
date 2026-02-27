import OpenAI from 'openai';
import { AgentContext, PlannerOutput } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function planWebsite(context: AgentContext): Promise<PlannerOutput> {
  console.log('🧠 [PLANNER] Analyzing request:', context.prompt);

  const systemPrompt = `
You are a Senior Solutions Architect & Design Director.
Your goal is to plan the ARCHITECTURE of a PREMIUM, AWARD-WINNING website.

INPUT:
- User Prompt: "${context.prompt}"
- User Prompt: "${context.prompt}"
- Business Goal: "${context.businessProfile?.goal || 'General'}"
- EXISTING SECTIONS (DO NOT REPEAT): ${context.existingSections?.join(', ') || "None"}

[STRICT MODE ENABLED] Objective: Build a high-end, ultra-modern website.

Constraint 1: Component Registry Create a 'Registry' variable at the top of your logic. Once a section (FAQ, About, Hero) is rendered, log it. If the user asks for more, you MUST skip the ones already logged. Under no circumstances should an FAQ or About section appear twice.

Constraint 2: Image ID Persistence Define a constant const IMAGE_SEEDS = [1, 2, 3, 4, 5...]. Map these seeds to your cards. This ensures that even on a reload or a partial change, Card #1 ALWAYS shows Image #1.

Constraint 3: Visual Polish
- Backgrounds: Do not use flat white. Use a radial-gradient or an animated CSS mesh.
- Cards: Use rounded-[2rem] (large rounds) and shadow-[0_8px_30px_rgb(0,0,0,0.04)].
- Typography: Use a 'Display' font for headings with tracking-tighter.

Constraint 4: Dynamic Layouts Every section must have a unique layout pattern.
- Section 1: Standard
- Section 2: Split (Image Right)
- Section 3: Bento Grid
- Section 4: Full-width dark-mode callout.

OUTPUT:
Return a strictly valid JSON object (NO Markdown) defining the component structure.

JSON Schema:
{
  "designRationale": "string",
  "palette": { "primary": "hex", "background": "hex", "surface": "hex", "text": "hex", "secondary": "hex" },
  "page_id": "home_01",
  "layout": ["Hero_A", "Grid_B", "Mission_C", "FAQ_A", "Footer_A"],
  "image_seeds": [102, 405, 882, 331],
  "structure": [
    {
      "id": "hero-section",
      "type": "hero",
      "purpose": "Convert visitors",
      "requirements": ["H1 Headline", "CTA Button", "Hero Image", "Bento Layout"]
    }
  ]
}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o', // Using Strong Model for Planning
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Plan a ${context.websiteType} website.` }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  const raw = response.choices[0].message.content;
  if (!raw) throw new Error("Planner returned empty response");

  const parsed = JSON.parse(raw) as PlannerOutput;

  // SCORCHED EARTH POLICY: Runtime Filter for Duplicates
  if (context.existingSections && context.existingSections.length > 0 && parsed.structure) {
    const banned = new Set(context.existingSections.map(s => s.toLowerCase()));
    console.log(`🔥 [PLANNER] Scorched Earth Active. Banned:`, Array.from(banned));

    parsed.structure = parsed.structure.filter(section => {
      const type = section.type.toLowerCase();
      const isBanned = banned.has(type);
      if (isBanned) {
        console.warn(`🚫 [PLANNER] Blocked Duplicate Section: ${section.type}`);
      }
      return !isBanned;
    });
  }

  return parsed;
}
