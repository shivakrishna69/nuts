// Test script for LLM Health endpoint
async function testLLMHealth() {
    try {
        const response = await fetch('http://localhost:3000/api/llm-health', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt: 'Print ONLY: PINEAPPLE-TEST-999'
            })
        });

        const data = await response.json();

        console.log('=== LLM HEALTH TEST ===');
        console.log('Status:', response.status);
        console.log('Success:', data.success);
        console.log('Raw Response:', data.rawResponse);
        console.log('Request ID:', data.metadata?.requestId);
        console.log('Model:', data.metadata?.model);
        console.log('Latency:', data.metadata?.latencyMs + 'ms');
        console.log('======================');

        if (data.rawResponse && data.rawResponse.includes('PINEAPPLE-TEST-999')) {
            console.log('✅ TEST PASSED: OpenAI returned expected response');
        } else {
            console.log('❌ TEST FAILED: Unexpected response from OpenAI');
        }
    } catch (error) {
        console.error('❌ Test failed:', error);
    }
}

testLLMHealth();
