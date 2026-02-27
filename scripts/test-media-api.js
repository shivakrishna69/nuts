// Native fetch is available in Node 18+
async function testMediaAPIs() {
    const baseUrl = 'http://localhost:3000';
    const query = 'modern technology';

    console.log('🧪 Testing Media APIs...');

    // 1. Test Images API
    console.log('\n📸 Testing /api/images...');
    try {
        const res = await fetch(`${baseUrl}/api/images?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        console.log('Result:', data.hits?.length ? `✅ Found ${data.hits.length} images` : '❌ No images found');
        if (data.hits?.[0]) console.log('Sample URL:', data.hits[0].webformatURL);
    } catch (e) {
        console.error('❌ Images API failed:', e.message);
    }

    // 2. Test Videos API
    console.log('\n🎥 Testing /api/videos...');
    try {
        const res = await fetch(`${baseUrl}/api/videos?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        console.log('Result:', data.hits?.length ? `✅ Found ${data.hits.length} videos` : '❌ No videos found');
        if (data.hits?.[0]) console.log('Sample URL:', data.hits[0].url);
    } catch (e) {
        console.error('❌ Videos API failed:', e.message);
    }

    // 3. Test Designs API
    console.log('\n🎨 Testing /api/designs...');
    try {
        const res = await fetch(`${baseUrl}/api/designs?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        console.log('Result:', data.designs?.length ? `✅ Found ${data.designs.length} inspiration points` : '❌ No designs found');
        if (data.designs?.[0]) console.log('Sample Title:', data.designs[0].title);
    } catch (e) {
        console.error('❌ Designs API failed:', e.message);
    }
}

testMediaAPIs();
