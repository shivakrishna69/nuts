import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export const runtime = 'nodejs';
export const maxDuration = 30;

/**
 * LLM Health Check Route
 * Tests that OpenAI API is working and returns raw response
 * POST /api/llm-health
 * Body: { "prompt": "Print ONLY: PINEAPPLE-TEST-999" }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { prompt } = body;

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                {
                    error: 'OpenAI API key not configured',
                    configured: false
                },
                { status: 500 }
            );
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        console.log('🧪 LLM Health Test - Sending prompt:', prompt);

        const startTime = Date.now();
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are a test assistant. Follow instructions exactly.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0,
            max_tokens: 100
        });

        const latencyMs = Date.now() - startTime;
        const rawResponse = completion.choices[0]?.message?.content || '';

        console.log('✅ LLM Health Test - Response:', rawResponse);

        return NextResponse.json({
            success: true,
            rawResponse,
            metadata: {
                model: completion.model,
                requestId: completion.id,
                latencyMs,
                finishReason: completion.choices[0]?.finish_reason,
                usage: completion.usage
            }
        });

    } catch (error: any) {
        console.error('❌ LLM Health Test Failed:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message,
                type: error.constructor.name,
                details: error.response?.data || error.toString()
            },
            { status: 500 }
        );
    }
}
