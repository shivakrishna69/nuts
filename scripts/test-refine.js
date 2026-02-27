
async function testRefine() {
    console.log('Testing /api/refine with Raw Code...');

    // Mock a current spec with raw code
    const mockSpec = {
        id: 'test-123',
        sections: [
            {
                type: 'hero',
                content: {
                    isRawCode: true,
                    code: 'export default function Hero() { return <h1>Original Headline</h1>; }'
                }
            }
        ]
    };

    try {
        const res = await fetch('http://127.0.0.1:3000/api/refine', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: "Change headline to 'New Agentic Hero' and add a red button",
                currentSpec: mockSpec,
                activeVariantIndex: 0,
                projectId: 'test',
                variantId: 'v1'
            })
        });

        if (!res.ok) {
            console.error('API Error:', res.status, res.statusText);
            const text = await res.text();
            console.error('Body:', text);
            return;
        }

        const data = await res.json();
        console.log('Success! Response:');

        const newHero = data.updatedSpec.sections[0];
        console.log('Old Code:', mockSpec.sections[0].content.code);
        console.log('New Code:', newHero.content.code);

        if (newHero.content.code.includes('New Agentic Hero')) {
            console.log('✅ Verified: Code was updated with new headline!');
        } else {
            console.error('❌ Failed: New headline not found in code');
        }

    } catch (e) {
        console.error('Fetch failed:', e);
    }
}
testRefine();
