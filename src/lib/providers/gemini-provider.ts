import { AIProvider, AnalysisResult, AnalysisStep } from '../types';
import { GoogleGenAI } from '@google/genai';

export const geminiProvider: AIProvider = {
  name: 'Gemini 2.0 Flash',

  async analyze(companyName: string, onStep: (step: AnalysisStep) => void, context?: any, signal?: AbortSignal): Promise<AnalysisResult> {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }

    onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'active' });

    let attempts = 0;
    const maxAttempts = 2;

    while (attempts < maxAttempts) {
      try {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

        const ai = new GoogleGenAI({ apiKey });

        const systemPrompt = `
        You are an elite, world-class Senior Investment Analyst and AI Research Agent.
        The user is asking you to analyze the company: "${companyName}".
        
        Here is the collected context (financials, news, company profile, competitors):
        ${JSON.stringify(context, null, 2)}
        
        If the context is missing some data, use your own knowledge to fill it in accurately.
        
        Your response MUST be a single, valid JSON object matching this exact TypeScript schema:
        
        export interface AnalysisResult {
          company: {
            id: string; name: string; ticker: string; logo: string; // emoji like 🍎 or Ⓜ️
            sector: string; industry: string; founded: number; headquarters: string;
            employees: string; marketCap: string; description: string; website: string; ceo: string;
          };
          financials: {
            revenue: { year: string; value: number; }[]; // 5 years of data (value in billions)
            netIncome: { year: string; value: number; }[]; // 5 years of data
            grossMargin: number; operatingMargin: number; netMargin: number;
            revenueGrowth: number; earningsGrowth: number; debtToEquity: number;
            currentRatio: number; peRatio: number; pbRatio: number; psRatio: number;
            roe: number; roa: number; freeCashFlow: string;
          };
          recommendation: 'INVEST' | 'PASS';
          confidenceScore: number; // 0-100
          investmentScore: number; // 0-100
          executiveSummary: string; businessModel: string; marketPosition: string;
          swot: { strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[]; };
          competitors: { name: string; ticker: string; marketCap: string; peRatio: number; revenueGrowth: number; advantage: string; }[];
          risks: { title: string; description: string; severity: 'low' | 'medium' | 'high' | 'critical'; category: string; }[];
          opportunities: { title: string; description: string; impact: 'low' | 'medium' | 'high'; timeframe: string; }[];
          bullCase: string; bearCase: string; investmentThesis: string;
          newsSentiment: { title: string; source: string; date: string; sentiment: 'positive' | 'negative' | 'neutral'; summary: string; url: string; }[];
          industryAnalysis: string;
          sources: { title: string; url: string; type: 'financial' | 'news' | 'analysis' | 'official'; }[];
          growthMetrics: { metric: string; value: number; fullMark: number; }[]; // 5-6 metrics for a radar chart (value and fullMark out of 100)
          riskScore: number; // 0-100
        }
        
        Rules:
        1. ONLY return the JSON object. Do not include markdown code blocks like \`\`\`json.
        2. Fill in realistic and factual data. Use the latest data you know if context is lacking.
        3. Provide deep, professional, Apple-level/Stripe-level aesthetic insights in the text fields.
        `;

        console.log(`[BACKEND LOG] Gemini request started for ${companyName} (Attempt ${attempts + 1})`);
        // Create a timeout promise specifically for Gemini (15s)
        const geminiPromise = ai.models.generateContent({
          model: 'gemini-2.5-flash-lite',
          contents: systemPrompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2,
          }
        });

        const timeoutPromise = new Promise<never>((_, reject) => {
          const id = setTimeout(() => reject(new Error('Gemini API timeout')), 15000);
          if (signal) signal.addEventListener('abort', () => {
            clearTimeout(id);
            reject(new DOMException('Aborted', 'AbortError'));
          }, { once: true });
        });

        const response = await Promise.race([geminiPromise, timeoutPromise]) as any;

        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        console.log(`[BACKEND LOG] Gemini response received for ${companyName}`);

        let jsonString = response.text || "{}";
        
        // Cleanup markdown
        if (jsonString.startsWith('\`\`\`json')) {
          jsonString = jsonString.replace(/^\`\`\`json\n/, '').replace(/\n\`\`\`$/, '');
        } else if (jsonString.startsWith('\`\`\`')) {
          jsonString = jsonString.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
        }

        const result = JSON.parse(jsonString) as AnalysisResult;
        console.log(`[BACKEND LOG] Response parsed successfully for ${companyName}`);
        
        onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'complete' });
        onStep({ id: 5, title: 'Report Generated', description: 'Finalizing response...', status: 'complete' });
        return result;

      } catch (error: any) {
        if (error.name === 'AbortError') {
          throw error;
        }
        
        attempts++;
        if (attempts >= maxAttempts) {
          console.error("[BACKEND ERROR] Gemini API Error after retries:");
          console.error(JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
          let errorMsg = error.message || String(error);
          try {
            const parsed = JSON.parse(errorMsg);
            if (parsed.error && parsed.error.message) {
              errorMsg = parsed.error.message;
            }
          } catch (e) {
            // not json
          }
          onStep({ id: 4, title: 'AI Analysis Running', description: 'Generating comprehensive research report...', status: 'error', detail: errorMsg });
          throw new Error(errorMsg);
        }
        
        console.warn(`[BACKEND WARNING] Gemini API attempt ${attempts} failed. Retrying...`, error);
        // wait 1 second before retry
        await new Promise(r => setTimeout(r, 1000));
      }
    }
    
    throw new Error('Unable to generate AI report at the moment. Please try again.');
  }
};
