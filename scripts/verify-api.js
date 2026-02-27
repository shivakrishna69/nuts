
async function test() {
    console.log('Testing /api/generate...');
    try {
        const res = await fetch('http://127.0.0.1:3002/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: "Modern SaaS website",
                websiteType: "saas",
                style: "modern",
                sections: ["hero"]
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
        console.log(JSON.stringify(data, null, 2));

        // Validate structure
        if (data.variants && data.variants.length > 0) {
            const v = data.variants[0];
            console.log('Variant ID:', v.id);
            console.log('Sections:', v.spec.sections.length);
            const hero = v.spec.sections.find(s => s.type === 'hero');
            if (hero && hero.content.isRawCode) {
                console.log('✅ Verified: Hero section contains Raw Code!');
            } else {
                console.error('❌ Failed: Hero section does NOT contain Raw Code', hero ? hero.content : 'No hero');
            }
        } else {
            console.error('❌ No variants returned');
        }

    } catch (e) {
        console.error('Fetch failed:', e);
    }
}
test();
