import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const freepikKey = process.env.FREEPIK_API_KEY;

    if (!query) {
        return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    try {
        const { searchFreepik } = await import('@/lib/media/freepik');
        const designs = await searchFreepik(query, 'design');
        return NextResponse.json({ designs });

    } catch (error) {
        console.error('[DESIGNS_API] Fatal Error:', error);
        return NextResponse.json({ error: 'Failed to fetch design inspiration' }, { status: 500 });
    }
}
