import { NextRequest, NextResponse } from 'next/server';
import { createOrchestrator } from '@/lib/core/orchestrator/run';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const orchestrator = createOrchestrator();
    const result = await orchestrator.run(body);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('[INTELLIGENCE_API_ERROR]', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Intelligence processing failed' },
      { status: 500 }
    );
  }
}
