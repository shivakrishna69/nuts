import { NextResponse } from 'next/server';
import { planWebsite } from '@/lib/agent/planner';
import { generateSectionCode } from '@/lib/agent/coder';

export async function GET() {
    try {
        console.log('🧪 Triggering Internal Agent Test...');
        const context = {
            prompt: "A developer portfolio for a Three.js expert",
            websiteType: "portfolio",
            style: "minimal",
            businessProfile: { goal: "Showcase work" }
        };

        // 1. Plan
        const plan = await planWebsite(context);

        // 2. Code (First section only to save tokens)
        const firstSection = plan.structure[0];
        const code = await generateSectionCode(
            firstSection.type,
            firstSection.requirements,
            context,
            plan.palette
        );

        return NextResponse.json({
            success: true,
            plan,
            firstSectionCode: code.substring(0, 200) + "..."
        });

    } catch (error) {
        console.error("Test Failed:", error);
        return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Unknown' }, { status: 500 });
    }
}
