import { NextRequest } from 'next/server';
import { aiService } from '@/lib/ai-service';

const ANALYSIS_STEPS = [
  { id: 1, title: 'Searching Sources', description: 'Scanning financial databases and news sources...' },
  { id: 2, title: 'Collecting Financial Data', description: 'Gathering revenue, earnings, and balance sheet data...' },
  { id: 3, title: 'Analyzing Business Model', description: 'Evaluating revenue streams and competitive moats...' },
  { id: 4, title: 'Checking Competitors', description: 'Comparing market position against key competitors...' },
  { id: 5, title: 'Reading Latest News', description: 'Analyzing recent news sentiment and market events...' },
  { id: 6, title: 'Calculating Investment Score', description: 'Running quantitative models and risk assessment...' },
  { id: 7, title: 'Generating Recommendation', description: 'Synthesizing analysis into final investment thesis...' },
  { id: 8, title: 'Preparing Report', description: 'Formatting comprehensive research report...' },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const company = searchParams.get('company');

  if (!company) {
    return new Response(JSON.stringify({ error: 'Company name is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  console.log(`[BACKEND LOG] API request started for company: ${company}`);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const result = await aiService.analyze(company, (step) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'step', step })}\n\n`));
        }, request.signal);

        // Send final result
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'result', data: result })}\n\n`));
      } catch (error) {
        console.error(`[BACKEND ERROR] Stream failed for ${company}:`, error);
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'error', error: String(error) })}\n\n`));
      } finally {
        console.log(`[BACKEND LOG] Stream completed for ${company}`);
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
