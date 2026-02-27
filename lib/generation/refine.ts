import { DesignSpec } from '../design-spec';
import { runExpertRefinement, runRefinementAuditor } from '../agent/expert-agents';

interface RefineResult {
    updatedSpec: DesignSpec;
    targetSections: string[];
    changedPaths: string[];
    noOpDetected: boolean;
    fallbackApplied: boolean;
}

export async function refineDesign(currentSpec: DesignSpec, prompt: string): Promise<RefineResult> {
    console.log('🔧 [EXPERT SYSTEM] Refining design with prompt:', prompt);

    let nextSpec = JSON.parse(JSON.stringify(currentSpec)); // Deep clone
    const targetSections: string[] = ['expert-refinement'];
    const changedPaths: string[] = [];
    let noOpDetected = false;

    // Find the main "Agentic Page" section (which contains the raw code)
    // We look for any section that has isRawCode: true
    const agenticSectionIndex = nextSpec.sections.findIndex((s: any) => s.content?.isRawCode);

    if (agenticSectionIndex !== -1) {
        const section = nextSpec.sections[agenticSectionIndex];
        const currentCode = (section.content as any).code;

        try {
            // CALL EXPERT AGENT FOR REFINEMENT
            // We pass a minimal context since we don't have the full original context here yet
            // In a full implementation, we'd hydrate this from DB/Metadata
            const newCode = await runExpertRefinement(currentCode, prompt, {
                prompt: prompt,
                websiteType: nextSpec.websiteType,
                style: nextSpec.style
            });

            if (newCode === currentCode) {
                noOpDetected = true;
            } else {
                // AUDIT (REFLECT STEP)
                const audit = await runRefinementAuditor(currentCode, newCode);

                if (audit.authorized) {
                    (nextSpec.sections[agenticSectionIndex].content as any).code = newCode;
                    changedPaths.push(`sections[${agenticSectionIndex}].content.code`);
                } else {
                    console.warn(`⚠️ Refinement Rejected: ${audit.reason}. Rolling back.`);
                    // Fallback: Stick with 'nextSpec' (which is clone of currentSpec)
                    // We effectively discard 'newCode'
                    return {
                        updatedSpec: currentSpec, // Return original
                        targetSections: [],
                        changedPaths: [],
                        noOpDetected: false,
                        fallbackApplied: true // Signal UI
                    };
                }
            }

        } catch (e) {
            console.error('Expert Refinement Failed:', e);
            throw new Error('Failed to refine code via Expert System.');
        }
    } else {
        console.warn('⚠️ No Agentic Code section found. Skipping refinement.');
        noOpDetected = true;
    }

    return {
        updatedSpec: nextSpec,
        targetSections,
        changedPaths,
        noOpDetected,
        fallbackApplied: false
    };
}
