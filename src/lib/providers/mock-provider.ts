import { AIProvider, AnalysisResult, AnalysisStep } from '../types';
import { companyDatabase, generateDynamicCompanyData } from '../company-data';

const ANALYSIS_STEPS: Omit<AnalysisStep, 'status'>[] = [
  { id: 1, title: 'Searching Sources', description: 'Scanning financial databases and news sources...' },
  { id: 2, title: 'Collecting Financial Data', description: 'Gathering revenue, earnings, and balance sheet data...' },
  { id: 3, title: 'Analyzing Business Model', description: 'Evaluating revenue streams and competitive moats...' },
  { id: 4, title: 'Checking Competitors', description: 'Comparing market position against key competitors...' },
  { id: 5, title: 'Reading Latest News', description: 'Analyzing recent news sentiment and market events...' },
  { id: 6, title: 'Calculating Investment Score', description: 'Running quantitative models and risk assessment...' },
  { id: 7, title: 'Generating Recommendation', description: 'Synthesizing analysis into final investment thesis...' },
  { id: 8, title: 'Preparing Report', description: 'Formatting comprehensive research report...' },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockProvider: AIProvider = {
  name: 'AURA Neural Engine v2.4',
  
  async analyze(companyName: string, onStep: (step: AnalysisStep) => void, context?: any, signal?: AbortSignal): Promise<AnalysisResult> {
    const normalizedName = companyName.toLowerCase().trim();
    
    // Process each step with realistic delays
    for (let i = 0; i < ANALYSIS_STEPS.length; i++) {
      const step = ANALYSIS_STEPS[i];
      
      // Mark current step as active
      onStep({ ...step, status: 'active' });
      
      // Simulate processing time (vary between steps)
      const baseDelay = 600;
      const variance = Math.random() * 400;
      await delay(baseDelay + variance);
      
      // Mark step as complete
      onStep({ ...step, status: 'complete' });
    }
    
    // Return data from database or generate dynamically
    const result = companyDatabase[normalizedName] 
      || companyDatabase[Object.keys(companyDatabase).find(k => k.includes(normalizedName) || normalizedName.includes(k)) || '']
      || generateDynamicCompanyData(companyName);
    
    return result;
  }
};
