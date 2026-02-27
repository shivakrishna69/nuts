import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const pexelsKey = process.env.PEXELS_API_KEY;
    const freepikKey = process.env.FREEPIK_API_KEY;

    if (!query) {
        return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    try {
        const results: any[] = [];

        // 1. Try Pexels Videos (High quality stock footage)
        if (pexelsKey) {
            try {
                const response = await fetch(`https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=5`, {
                    headers: { 'Authorization': pexelsKey }
                });
                if (response.ok) {
                    const data = await response.json();
                    if (Array.isArray(data.videos)) {
                        data.videos.forEach((v: any) => {
                            const file = v.video_files.find((f: any) => f.quality === 'hd') || v.video_files[0];
                            if (file) {
                                results.push({
                                    url: file.link,
                                    preview: v.image,
                                    duration: v.duration
                                });
                            }
                        });
                    }
                }
            } catch (e) {
                console.error('[VIDEO_PROXY] Pexels failed:', e);
            }
        }

        // 2. Try Freepik (Subtle Motion)
        try {
            const { searchFreepik } = await import('@/lib/media/freepik');
            const freepikMotion = await searchFreepik(query, 'image'); // Freepik doesn't have a clear video API yet, using images as fallback motion markers
            freepikMotion.slice(0, 2).forEach(item => {
                results.push({
                    url: item.url,
                    preview: item.thumbnail,
                    type: 'freepik-motion'
                });
            });
        } catch (e) {
            // silent fail
        }

        if (results.length > 0) {
            return NextResponse.json({ hits: results });
        }

        // Fallback or No Results
        return NextResponse.json({ hits: [] });

    } catch (error) {
        console.error('[VIDEOS_API] Fatal Error:', error);
        return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 });
    }
}
