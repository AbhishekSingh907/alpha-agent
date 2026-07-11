import Groq from 'groq-sdk';
import { AIProvider, AnalysisResult, AnalysisStep } from '../types';

export const groqProvider: AIProvider = {
  name: 'Llama 3.3 70B (Groq)',

  async analyze(companyName: string, onStep: (step: AnalysisStep) => void, context?: any, signal?: AbortSignal): Promise<AnalysisResult> {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      throw new Error('GROQ_API_KEY is not set in environment variables.');
    }

    onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'active' });

    const groq = new Groq({ apiKey });

    const systemPrompt = `You are an elite, world-class Senior Investment Analyst and AI Research Agent.
The user is asking you to analyze the company: "${companyName}".

Here is the collected context (financials, news, company profile, competitors):
${JSON.stringify(context, null, 2)}

If the context is missing some data, use your own knowledge to fill it in accurately.

Your response MUST be a single, valid JSON object with NO markdown, NO code blocks, NO extra text.
Use this exact TypeScript schema:

{
  "company": {
    "id": "string",
    "name": "string",
    "ticker": "string",
    "logo": "emoji like 🍎",
    "sector": "string",
    "industry": "string",
    "founded": 1976,
    "headquarters": "string",
    "employees": "string",
    "marketCap": "string",
    "description": "string",
    "website": "string",
    "ceo": "string"
  },
  "financials": {
    "revenue": [{"year": "2020", "value": 274.5}, {"year": "2021", "value": 365.8}, {"year": "2022", "value": 394.3}, {"year": "2023", "value": 383.3}, {"year": "2024", "value": 391.0}],
    "netIncome": [{"year": "2020", "value": 57.4}, {"year": "2021", "value": 94.7}, {"year": "2022", "value": 99.8}, {"year": "2023", "value": 97.0}, {"year": "2024", "value": 93.7}],
    "grossMargin": 45.0,
    "operatingMargin": 30.0,
    "netMargin": 25.0,
    "revenueGrowth": 2.0,
    "earningsGrowth": -3.0,
    "debtToEquity": 1.5,
    "currentRatio": 1.07,
    "peRatio": 28.5,
    "pbRatio": 45.0,
    "psRatio": 7.5,
    "roe": 160.0,
    "roa": 22.0,
    "freeCashFlow": "$110B"
  },
  "recommendation": "INVEST",
  "confidenceScore": 85,
  "investmentScore": 80,
  "executiveSummary": "string (2-3 paragraphs)",
  "businessModel": "string",
  "marketPosition": "string",
  "swot": {
    "strengths": ["string", "string", "string", "string"],
    "weaknesses": ["string", "string", "string", "string"],
    "opportunities": ["string", "string", "string", "string"],
    "threats": ["string", "string", "string", "string"]
  },
  "competitors": [
    {"name": "string", "ticker": "string", "marketCap": "string", "peRatio": 25.0, "revenueGrowth": 5.0, "advantage": "string"}
  ],
  "risks": [
    {"title": "string", "description": "string", "severity": "high", "category": "string"}
  ],
  "opportunities": [
    {"title": "string", "description": "string", "impact": "high", "timeframe": "string"}
  ],
  "bullCase": "string",
  "bearCase": "string",
  "investmentThesis": "string",
  "newsSentiment": [
    {"title": "string", "source": "string", "date": "2024-01-15", "sentiment": "positive", "summary": "string", "url": "https://example.com"}
  ],
  "industryAnalysis": "string",
  "sources": [
    {"title": "string", "url": "https://example.com", "type": "financial"}
  ],
  "growthMetrics": [
    {"metric": "Revenue Growth", "value": 75, "fullMark": 100},
    {"metric": "Profit Margin", "value": 80, "fullMark": 100},
    {"metric": "Market Share", "value": 70, "fullMark": 100},
    {"metric": "Innovation", "value": 90, "fullMark": 100},
    {"metric": "Financial Health", "value": 85, "fullMark": 100},
    {"metric": "ESG Score", "value": 65, "fullMark": 100}
  ],
  "riskScore": 30
}

CRITICAL: Return ONLY the raw JSON. No markdown. No explanation. No code blocks. Start your response with { and end with }.`;

    let attempts = 0;
    const maxAttempts = 2;

    while (attempts < maxAttempts) {
      const model = attempts === 0 ? 'llama-3.1-8b-instant' : 'llama-3.3-70b-versatile';
      const timeoutMs = attempts === 0 ? 8000 : 15000;

      try {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

        console.log(`[BACKEND LOG] Groq request started for ${companyName} using ${model} (Attempt ${attempts + 1})`);

        const timeoutPromise = new Promise<never>((_, reject) => {
          const id = setTimeout(() => reject(new Error(`Groq API timeout after ${timeoutMs}ms`)), timeoutMs);
          if (signal) signal.addEventListener('abort', () => {
            clearTimeout(id);
            reject(new DOMException('Aborted', 'AbortError'));
          }, { once: true });
        });

        const groqPromise = groq.chat.completions.create({
          model: model,
          messages: [
            {
              role: 'user',
              content: systemPrompt,
            }
          ],
          temperature: 0.2,
          max_tokens: 8000,
          response_format: { type: 'json_object' },
        });

        const completion = await Promise.race([groqPromise, timeoutPromise]) as any;

        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        console.log(`[BACKEND LOG] Groq response received for ${companyName}`);

        const jsonString = completion.choices[0]?.message?.content || '{}';
        const result = JSON.parse(jsonString) as AnalysisResult;
        console.log(`[BACKEND LOG] Response parsed successfully for ${companyName}`);

        onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'complete' });
        onStep({ id: 5, title: 'Report Generated', description: 'Finalizing response...', status: 'complete' });
        return result;

      } catch (error: any) {
        if (error.name === 'AbortError') throw error;

        attempts++;
        if (attempts >= maxAttempts) {
          console.error('[BACKEND ERROR] Groq API Error after retries:', error);
          let errorMsg = error.message || String(error);
          onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'error', detail: errorMsg });
          throw new Error(errorMsg);
        }
        console.warn(`[BACKEND WARNING] Groq attempt ${attempts} failed (${error.message}). Retrying immediately with fallback...`);
      }
    }

    throw new Error('Unable to generate AI report at the moment. Please try again.');
  }
};
