import { NextRequest, NextResponse } from 'next/server';
import { generateDesignSpec } from '@/lib/generation/ai-composer';
import { convertSpecToDesignState } from '@/lib/conversion';
import { retrieveStyleContext } from '@/lib/generation/styleRetrieval';
import {
    generateLayoutSignature,
    checkVariantDiversity,
    enforceVariantDiversity,
    checkHistoricalDiversity,
    storeLayoutSignature
} from '@/lib/generation/diversity';

// Increase timeout for 3-variant generation
export const maxDuration = 60;
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
    try {
        const body = await request.text();
        let prompt, websiteType, style, sections, businessProfile;

        try {
            const json = JSON.parse(body);
            prompt = json.prompt;
            websiteType = json.websiteType;
            style = json.style;
            sections = json.sections;
            businessProfile = json.businessProfile;
        } catch (e) {
            return NextResponse.json(
                { error: 'Invalid JSON body' },
                { status: 400 }
            );
        }

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: 'Server Configuration Error: Missing OPENAI_API_KEY' },
                { status: 500 }
            );
        }

        console.log('🚀 API: Generating 3 variants with style system...');

        // STEP 1: Retrieve Style Context
        const styleContext = retrieveStyleContext(
            prompt,
            websiteType,
            sections?.length || 5
        );

        // STEP 2: Generate 3 Variants with Style Context
        const generationResult = await generateDesignSpec({
            prompt,
            websiteType: styleContext.industry,
            style: style || 'modern',
            sections: sections || styleContext.contentModules.map((m: any) => m.id),
            styleContext, // Pass style context to AI
            businessProfile: businessProfile // Pass business profile
        } as any);

        // STEP 3: Normalize each variant
        const { normalizeDesignSpec } = await import('@/lib/generation/normalization');
        const normalizedVariants = generationResult.variants.map(rawSpec => {
            const { spec, warnings } = normalizeDesignSpec(rawSpec);
            if (warnings.length > 0) {
                console.log(`⚠️  Normalization warnings for ${spec.title}:`, warnings);
            }
            return spec;
        });

        // STEP 4: Check and enforce variant diversity
        const isDiverse = checkVariantDiversity(normalizedVariants);
        let finalVariants = normalizedVariants;

        if (!isDiverse) {
            console.log('🔧 Enforcing variant diversity...');
            finalVariants = enforceVariantDiversity(
                normalizedVariants,
                styleContext.heroPattern ? [styleContext.heroPattern.id] : [],
                styleContext.sectionPatterns.map(p => p.id)
            );
        }

        // STEP 5: Store layout signatures
        for (const variant of finalVariants) {
            const signature = generateLayoutSignature(variant);
            storeLayoutSignature(signature);
        }

        // STEP 6: Convert to DesignState for renderer
        const variantsWithStates = finalVariants.map((spec, index) => {
            const designState = convertSpecToDesignState(spec);
            return {
                id: spec.id,
                label: `Variant ${index + 1}`,
                spec: spec,
                designState: designState
            };
        });

        console.log(`✅ Generated ${variantsWithStates.length} diverse variants`);

        return NextResponse.json({
            success: true,
            projectId: `proj_${Date.now()}`,
            variants: variantsWithStates,
            debug: {
                model: (generationResult as any).model,
                latencyMs: (generationResult as any).latencyMs,
                seeds: (generationResult as any).seeds,
                requestId: (generationResult as any).requestId,
                nonce: (generationResult as any).nonce,
                providerUsed: (generationResult as any).providerUsed || 'openai',
                fallbackReason: (generationResult as any).fallbackReason,
                styleContext: {
                    industry: styleContext.industry,
                    heroPattern: styleContext.heroPattern.id,
                    sectionPatterns: styleContext.sectionPatterns.map(p => p.id),
                    palette: styleContext.paletteDirection.name
                },
                diversityEnforced: !isDiverse
            }
        });

    } catch (error: any) {
        console.error('❌ Generation Error:', error);
        return NextResponse.json(
            {
                error: 'Failed to generate website',
                details: error.message,
                stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
            },
            { status: 500 }
        );
    }
}
