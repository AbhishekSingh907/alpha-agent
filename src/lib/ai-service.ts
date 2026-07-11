// This is the abstraction layer that supports:
// - MockProvider (default)
// - Future: GeminiProvider, OpenAIProvider, ClaudeProvider

import { AIProvider, AnalysisResult, AnalysisStep } from './types';
import { mockProvider } from './providers/mock-provider';
import { geminiProvider } from './providers/gemini-provider';
import { groqProvider } from './providers/groq-provider';

export type ProviderType = 'mock' | 'gemini' | 'openai' | 'claude' | 'groq';

class AIService {
  private provider: AIProvider;
  private static instance: AIService;

  private constructor() {
    this.provider = this.createProvider(
      (process.env.NEXT_PUBLIC_AI_PROVIDER as ProviderType) || 'mock'
    );
  }

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  private createProvider(type: ProviderType): AIProvider {
    switch (type) {
      case 'mock':
        return mockProvider;
      case 'gemini':
        return geminiProvider;
      case 'groq':
        return groqProvider;
      case 'openai':
        console.warn('OpenAI provider not implemented, falling back to mock');
        return mockProvider;
      case 'claude':
        console.warn('Claude provider not implemented, falling back to mock');
        return mockProvider;
      default:
        return mockProvider;
    }
  }

  setProvider(type: ProviderType): void {
    this.provider = this.createProvider(type);
  }

  getProviderName(): string {
    return this.provider.name;
  }

  async analyze(
    companyName: string,
    onStep: (step: AnalysisStep) => void,
    signal?: AbortSignal
  ): Promise<AnalysisResult> {
    const { gatherAllDataParallel } = await import('./data-fetchers');
    
    onStep({ id: 1, title: 'Company Profile Loaded', description: 'Fetching company metadata...', status: 'active' });
    onStep({ id: 2, title: 'Financial Data Loaded', description: 'Fetching revenue and metrics...', status: 'active' });
    onStep({ id: 3, title: 'Latest News Loaded', description: 'Fetching recent headlines...', status: 'active' });
    
    // Run parallel fetching
    const context = await gatherAllDataParallel(companyName, signal);
    
    if (context.profile) onStep({ id: 1, title: 'Company Profile Loaded', description: 'Metadata retrieved', status: 'complete' });
    else onStep({ id: 1, title: 'Company Profile Loaded', description: 'Failed to retrieve profile', status: 'error' });
    
    if (context.financials) onStep({ id: 2, title: 'Financial Data Loaded', description: 'Financials retrieved', status: 'complete' });
    else onStep({ id: 2, title: 'Financial Data Loaded', description: 'Failed to retrieve financials', status: 'error' });
    
    if (context.news) onStep({ id: 3, title: 'Latest News Loaded', description: 'News retrieved', status: 'complete' });
    else onStep({ id: 3, title: 'Latest News Loaded', description: 'Failed to retrieve news', status: 'error' });
    
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

    // Send context to AI Provider
    return this.provider.analyze(companyName, onStep, context, signal);
  }
}

export const aiService = AIService.getInstance();
