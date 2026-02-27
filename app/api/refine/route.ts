import { NextRequest, NextResponse } from 'next/server';
import { refineDesign } from '@/lib/generation/refine';

export async function POST(request: NextRequest) {
    try {
        const { prompt, currentSpec, activeVariantIndex, projectId, variantId } = await request.json();

        if (!prompt || !currentSpec) {
            return NextResponse.json(
                { error: 'Prompt and Current Spec are required' },
                { status: 400 }
            );
        }

        console.log('🔧 Refine API called:', {
            prompt,
            activeVariantIndex,
            projectId,
            variantId,
            sectionCount: currentSpec.sections?.length
        });

        // Capture before state
        const beforeHero = currentSpec.sections?.find((s: any) => s.type?.toLowerCase() === 'hero');
        const beforePortfolio = currentSpec.sections?.find((s: any) => s.type?.toLowerCase() === 'portfolio');

        // Call refine logic
        const result = await refineDesign(currentSpec, prompt);

        // Capture after state
        const afterHero = result.updatedSpec.sections?.find((s: any) => s.type?.toLowerCase() === 'hero');
        const afterPortfolio = result.updatedSpec.sections?.find((s: any) => s.type?.toLowerCase() === 'portfolio');

        // Build comprehensive debug info
        const debug = {
            activeVariantIndex,
            variantId,
            targetSections: result.targetSections,
            changedPaths: result.changedPaths,
            // Safe access using optional chaining for raw code check
            isRawCodeBefore: (beforeHero?.content as any)?.isRawCode,
            isRawCodeAfter: (afterHero?.content as any)?.isRawCode,
            noOpDetected: result.noOpDetected,
            fallbackApplied: result.fallbackApplied
        };

        console.log('✅ Refine complete:', debug);

        return NextResponse.json({
            ok: true,
            updatedSpec: result.updatedSpec,
            debug
        });

    } catch (error: any) {
        console.error('Refinement Error:', error);
        return NextResponse.json(
            { error: 'Failed to refine design', details: error.message },
            { status: 500 }
        );
    }
}
