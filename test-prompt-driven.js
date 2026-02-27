// Test script to demonstrate prompt-driven generation
async function testPromptDriven() {
    console.log('🧪 Testing Prompt-Driven AI Generation\n');

    const testCases = [
        {
            name: 'Restaurant Website',
            prompt: 'Create a restaurant website with hero showing delicious food images, about section with chef photo on left and story on right, menu with food categories, and contact form',
            websiteType: 'restaurant',
            style: 'modern',
            sections: ['hero', 'about', 'menu', 'contact']
        },
        {
            name: 'Portfolio Website',
            prompt: 'Create a UX designer portfolio with hero introducing myself, projects gallery in masonry grid, skills section, and contact form',
            websiteType: 'portfolio',
            style: 'minimal',
            sections: ['hero', 'portfolio', 'about', 'contact']
        },
        {
            name: 'SaaS Website',
            prompt: 'Create a project management SaaS website with hero showing product benefits, features section with icons, pricing table with 3 tiers, and call to action',
            websiteType: 'saas',
            style: 'modern',
            sections: ['hero', 'features', 'pricing', 'cta']
        }
    ];

    for (const testCase of testCases) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`📝 Test: ${testCase.name}`);
        console.log(`${'='.repeat(60)}`);
        console.log(`Prompt: "${testCase.prompt}"\n`);

        try {
            const response = await fetch('http://localhost:3000/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(testCase)
            });

            const data = await response.json();

            if (data.success && data.variants) {
                console.log(`✅ Generated ${data.variants.length} variants\n`);

                data.variants.forEach((variant, i) => {
                    console.log(`--- Variant ${i + 1}: ${variant.label || variant.id} ---`);

                    // Check hero section
                    const heroSection = variant.designState?.blueprint?.sections?.find(s => s.type === 'hero');
                    if (heroSection) {
                        console.log(`  Hero Layout: ${heroSection.layoutPattern || 'N/A'}`);
                        console.log(`  Hero Headline: ${heroSection.content?.headline?.substring(0, 50) || 'N/A'}...`);
                        console.log(`  Hero Image: ${heroSection.content?.imageQuery?.substring(0, 40) || 'N/A'}...`);
                    }

                    // Check if content is relevant to prompt
                    const headline = heroSection?.content?.headline || '';
                    const isRelevant = testCase.websiteType === 'restaurant'
                        ? (headline.toLowerCase().includes('food') || headline.toLowerCase().includes('restaurant') || headline.toLowerCase().includes('cuisine'))
                        : testCase.websiteType === 'portfolio'
                            ? (headline.toLowerCase().includes('design') || headline.toLowerCase().includes('creative') || headline.toLowerCase().includes('portfolio'))
                            : (headline.toLowerCase().includes('project') || headline.toLowerCase().includes('manage') || headline.toLowerCase().includes('team'));

                    console.log(`  Content Relevance: ${isRelevant ? '✅ Relevant' : '❌ Generic'}`);
                    console.log('');
                });

                // Check diversity
                const heroLayouts = data.variants.map(v =>
                    v.designState?.blueprint?.sections?.find(s => s.type === 'hero')?.layoutPattern
                ).filter(Boolean);

                const uniqueLayouts = new Set(heroLayouts);
                console.log(`\n🎨 Layout Diversity: ${uniqueLayouts.size}/${data.variants.length} unique hero layouts`);

                if (uniqueLayouts.size === data.variants.length) {
                    console.log('✅ All variants have different layouts');
                } else {
                    console.log('⚠️  Some variants share the same layout');
                }

            } else {
                console.log('❌ Generation failed:', data.error || 'Unknown error');
            }

        } catch (error) {
            console.log('❌ Test failed:', error.message);
        }

        // Wait between tests
        if (testCase !== testCases[testCases.length - 1]) {
            console.log('\n⏳ Waiting 5 seconds before next test...');
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }

    console.log(`\n${'='.repeat(60)}`);
    console.log('🎉 All tests completed!');
    console.log(`${'='.repeat(60)}\n`);
}

testPromptDriven();
