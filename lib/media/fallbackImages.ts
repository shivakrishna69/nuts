export async function searchPexels(query: string): Promise<string[]> {
    const key = process.env.PEXELS_API_KEY;
    if (!key) return [];
    try {
        const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5`, {
            headers: { 'Authorization': key }
        });
        const data = await response.json();
        return data.photos?.map((p: any) => p.src.large) || [];
    } catch (e) {
        console.error('[PEXELS] Fetch failed:', e);
        return [];
    }
}

export async function searchPixabay(query: string): Promise<string[]> {
    const key = process.env.PIXABAY_API_KEY;
    if (!key) return [];
    try {
        const url = `https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(query)}&image_type=photo&per_page=5`;
        const response = await fetch(url);
        const data = await response.json();
        return data.hits?.map((h: any) => h.webformatURL) || [];
    } catch (e) {
        console.error('[PIXABAY] Fetch failed:', e);
        return [];
    }
}
