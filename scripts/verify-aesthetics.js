
const fs = require('fs');

async function testAesthetics() {
    console.log('🎨 Testing "Lovable" Aesthetics...');

    try {
        const res = await fetch('http://127.0.0.1:3000/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: "A premium portfolio for a high-end photographer",
                websiteType: "portfolio",
                style: "luxury",
                sections: ["hero", "portfolio"]
            })
        });

        if (!res.ok) {
            console.error('API Error:', res.status);
            return;
        }

        const data = await res.json();
        const variant = data.variants[0];
        const code = variant.spec.sections.map(s => s.content.code).join('\n');

        // Aesthetic Tokens to Check
        const tokens = [
            'backdrop-blur',
            'tracking-tight',
            'bg-white/5',
            'border-white/10',
            'shadow-xl',
            'rounded-2xl',
            'lucide-react'
        ];

        console.log('\n🔍 Aesthetic Token Audit:');
        let score = 0;
        tokens.forEach(token => {
            if (code.includes(token)) {
                console.log(`✅ Found: "${token}"`);
                score++;
            } else {
                console.log(`❌ Missing: "${token}"`);
            }
        });

        console.log(`\n🏆 Quality Score: ${score}/${tokens.length}`);

        if (score >= 4) {
            console.log('✨ VERIFICATION PASSED: Design meets "Lovable" standards.');
        } else {
            console.error('⚠️ VERIFICATION FAILED: Design is too generic.');
        }

    } catch (e) {
        console.error('Test failed:', e);
    }
}

testAesthetics();
