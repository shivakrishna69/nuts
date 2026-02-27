// Quick test to check if generation API is working
const testGeneration = async () => {
    console.log('Testing generation API...');

    try {
        const response = await fetch('http://localhost:3000/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: 'create a portfolio with hero about us and portfolio cta and form section',
                websiteType: 'portfolio',
                style: 'modern',
                sections: ['hero', 'about', 'portfolio', 'contact']
            })
        });

        console.log('Response status:', response.status);

        const data = await response.json();
        console.log('Response data:', JSON.stringify(data, null, 2));

        if (!response.ok) {
            console.error('ERROR:', data.error);
            console.error('Details:', data.details);
        } else {
            console.log('SUCCESS! Generated', data.variants?.length, 'variants');
            console.log('Sections in variant 1:', data.variants[0]?.designState?.sections?.length);
        }
    } catch (error) {
        console.error('FETCH ERROR:', error);
    }
};

testGeneration();
