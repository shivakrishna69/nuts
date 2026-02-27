export interface FreepikResource {
    title: string;
    thumbnail: string;
    tags: string[];
}

export async function searchFreepik(query: string, type: 'image' | 'design' | 'video' = 'image'): Promise<any[]> {
    const freepikKey = process.env.FREEPIK_API_KEY?.trim();
    if (!freepikKey) {
        console.warn('[FREEPIK] Missing API Key');
        return [];
    }

    // DEBUG: Log first 6 chars of key
    console.log(`[FREEPIK] Using Key: ${freepikKey.substring(0, 6)}... (Length: ${freepikKey.length})`);

    try {
        let url = `https://api.freepik.com/v1/resources?term=${encodeURIComponent(query)}&per_page=5`;

        if (type === 'design') {
            url += '&filters[content_type]=vector,psd';
        } else if (type === 'video') {
            // Freepik's video API might be different, for now we treat as image/motion
            // url += '&filters[content_type]=...';
        }

        const response = await fetch(url, {
            headers: { 'x-freepik-api-key': freepikKey }
        });

        if (!response.ok) {
            console.error(`[FREEPIK] API Error: ${response.status}`);
            return [];
        }

        const data = await response.json();
        if (!Array.isArray(data?.data)) return [];

        return data.data.map((item: any) => ({
            title: item.title,
            thumbnail: item.preview?.url || item.image?.source?.url || item.image?.url,
            tags: item.tags || [],
            url: item.image?.source?.url || item.preview?.url // For direct use
        }));
    } catch (e) {
        console.error('[FREEPIK] Fetch failed:', e);
        return [];
    }
}
