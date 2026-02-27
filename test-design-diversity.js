/**
 * Test script to diagnose why designs are repetitive
 * Run with: node test-design-diversity.js
 */

const testPrompts = [
    "Create a modern restaurant website with a hero section, menu, and gallery",
    "Build a SaaS landing page with features, pricing, and testimonials",
    "Design a portfolio website for a UX designer with projects and about section"
];

console.log("🔍 DESIGN DIVERSITY TEST\n");
console.log("This will test if AI is generating diverse designs or using templates\n");
console.log("Testing with 3 different prompts...\n");

async function testGeneration(prompt, index) {
    console.log(`\n${"=".repeat(80)}`);
    console.log(`TEST ${index + 1}: ${prompt}`);
    console.log("=".repeat(80));

    try {
        const response = await fetch('http://localhost:3000/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: prompt,
                websiteType: null, // Let it infer
                style: 'modern',
                sections: []
            })
        });

        const data = await response.json();

        if (data.success) {
            console.log(`\n✅ Generation successful`);
            console.log(`\n📊 Variants generated: ${data.variants.length}`);

            // Analyze each variant
            data.variants.forEach((variant, vIdx) => {
                console.log(`\n--- Variant ${vIdx + 1}: ${variant.label} ---`);
                const spec = variant.spec || variant.designState;

                // Check hero
                const hero = spec.sections?.find(s => s.type === 'hero');
                if (hero) {
                    console.log(`  Hero Pattern: ${hero.layoutPattern || 'NONE'}`);
                    console.log(`  Hero Headline: ${hero.content?.headline?.substring(0, 60) || 'NONE'}...`);
                    console.log(`  Hero Image Query: ${hero.content?.imageQuery || 'NONE'}`);
                }

                // Check sections
                console.log(`  Sections (${spec.sections?.length || 0}): ${spec.sections?.map(s => s.type).join(', ')}`);

                // Check if sections have layoutPatterns
                const patternsUsed = spec.sections?.map(s => s.layoutPattern).filter(Boolean);
                console.log(`  Layout Patterns Used: ${patternsUsed?.join(', ') || 'NONE'}`);
            });

            // Check debug info
            if (data.debug) {
                console.log(`\n🎨 Style Context:`);
                console.log(`  Industry: ${data.debug.styleContext?.industry || 'NONE'}`);
                console.log(`  Hero Pattern: ${data.debug.styleContext?.heroPattern || 'NONE'}`);
                console.log(`  Diversity Enforced: ${data.debug.diversityEnforced ? 'YES' : 'NO'}`);
            }

        } else {
            console.log(`\n❌ Generation failed: ${data.error}`);
        }

    } catch (error) {
        console.log(`\n❌ Request failed: ${error.message}`);
    }
}

async function runTests() {
    for (let i = 0; i < testPrompts.length; i++) {
        await testGeneration(testPrompts[i], i);

        if (i < testPrompts.length - 1) {
            console.log(`\n⏳ Waiting 2 seconds before next test...\n`);
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }

    console.log(`\n${"=".repeat(80)}`);
    console.log("🏁 TESTS COMPLETE");
    console.log("=".repeat(80));
    console.log("\n📋 ANALYSIS:");
    console.log("1. Check if hero patterns are different across variants");
    console.log("2. Check if headlines are specific to the prompt (not generic)");
    console.log("3. Check if sections match the prompt (restaurant should have menu, not pricing)");
    console.log("4. Check if layout patterns are being used (not 'NONE')");
    console.log("\nIf you see 'NONE' or same patterns everywhere, AI is being overridden by templates.");
}

runTests().catch(console.error);
