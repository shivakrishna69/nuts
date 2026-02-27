// Test script for full generation flow
async function testGeneration() {
    try {
        console.log('🧪 Testing full generation flow...\n');

        const response = await fetch('http://localhost:3000/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt: 'Create a modern SaaS website for a project management tool',
                websiteType: 'saas',
                style: 'modern',
                sections: ['hero', 'features', 'pricing', 'cta', 'footer']
            })
        });

        const data = await response.json();

        console.log('=== GENERATION TEST ===');
        console.log('Status:', response.status);
        console.log('Success:', data.success);
        console.log('Variants:', data.variants?.length || 0);
        console.log('\n--- Debug Info ---');
        console.log('Provider:', data.debug?.providerUsed);
        console.log('Request ID:', data.debug?.requestId);
        console.log('Nonce:', data.debug?.nonce?.substring(0, 12) + '...');
        console.log('Model:', data.debug?.model);
        console.log('Latency:', data.debug?.latencyMs + 'ms');
        console.log('Fallback Reason:', data.debug?.fallbackReason || 'N/A');
        console.log('======================\n');

        // Verify proof tracking
        const checks = {
            'OpenAI Provider': data.debug?.providerUsed === 'openai',
            'Request ID Present': !!data.debug?.requestId,
            'Nonce Present': !!data.debug?.nonce,
            'Model Correct': data.debug?.model === 'gpt-4o',
            '3 Variants Generated': data.variants?.length === 3,
            'No Fallback': !data.debug?.fallbackReason
        };

        console.log('--- Verification Checks ---');
        Object.entries(checks).forEach(([check, passed]) => {
            console.log(`${passed ? '✅' : '❌'} ${check}`);
        });

        const allPassed = Object.values(checks).every(v => v);
        console.log('\n' + (allPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'));

        // Show variant diversity
        if (data.variants?.length > 0) {
            console.log('\n--- Variant Info ---');
            data.variants.forEach((v, i) => {
                console.log(`Variant ${i + 1}: ${v.label || v.id}`);
            });
        }

    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

testGeneration();
