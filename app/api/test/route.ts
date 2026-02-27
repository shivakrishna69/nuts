import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    return NextResponse.json({ status: 'ok', message: 'Test endpoint working' });
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        console.log('Test API received:', body);

        return NextResponse.json({
            received: body,
            timestamp: new Date().toISOString(),
        });
    } catch (error: any) {
        console.error('Test API error:', error);
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}
