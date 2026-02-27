import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const pixabayKey = process.env.PIXABAY_API_KEY;
    const pexelsKey = process.env.PEXELS_API_KEY;
    const freepikKey = process.env.FREEPIK_API_KEY;

    if (!query) {
        return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    try {
        const results: any[] = [];

        // 1. Try Freepik (High quality, requested by user)
        try {
            const { searchFreepik } = await import('@/lib/media/freepik');
            const freepikResults = await searchFreepik(query, 'image');
            freepikResults.forEach(item => {
                results.push({ webformatURL: item.url });
            });
        } catch (e) {
            console.error('[IMAGE_PROXY] Freepik utility failed:', e);
        }

        // 2. Try Pexels
        if (results.length < 5 && pexelsKey) {
            try {
                const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5`, {
                    headers: { 'Authorization': pexelsKey }
                });
                const data = await response.json();
                if (data.photos && data.photos.length > 0) {
                    data.photos.forEach((p: any) => {
                        results.push({ webformatURL: p.src.large });
                    });
                }
            } catch (e) {
                console.error('[IMAGE_PROXY] Pexels failed:', e);
            }
        }

        // 3. Fallback: Pixabay
        if (results.length < 5 && pixabayKey) {
            try {
                const url = `https://pixabay.com/api/?key=${pixabayKey}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=5`;
                const response = await fetch(url);
                const data = await response.json();
                if (data.hits) {
                    data.hits.forEach((hit: any) => {
                        results.push({ webformatURL: hit.webformatURL });
                    });
                }
            } catch (e) {
                console.error('[IMAGE_PROXY] Pixabay failed:', e);
            }
        }

        if (results.length > 0) {
            return NextResponse.json({ hits: results.slice(0, 10) });
        }

        // Final Fallback: Unsplash Source (No Key Required)
        return NextResponse.json({
            hits: [
                { webformatURL: `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=80` }
            ]
        });

    } catch (error) {
        console.error('[IMAGES_API] Fatal Error:', error);
        return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 });
    }
}
