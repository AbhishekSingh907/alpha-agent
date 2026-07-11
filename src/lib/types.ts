// Company data
export interface Company {
  id: string;
  name: string;
  ticker: string;
  logo: string; // emoji representation
  sector: string;
  industry: string;
  founded: number;
  headquarters: string;
  employees: string;
  marketCap: string;
  description: string;
  website: string;
  ceo: string;
}

// Financial data
export interface FinancialData {
  revenue: DataPoint[];
  netIncome: DataPoint[];
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
  revenueGrowth: number;
  earningsGrowth: number;
  debtToEquity: number;
  currentRatio: number;
  peRatio: number;
  pbRatio: number;
  psRatio: number;
  roe: number;
  roa: number;
  freeCashFlow: string;
}

export interface DataPoint {
  year: string;
  value: number;
}

// Analysis
export interface AnalysisResult {
  company: Company;
  financials: FinancialData;
  recommendation: 'INVEST' | 'PASS';
  confidenceScore: number; // 0-100
  investmentScore: number; // 0-100
  executiveSummary: string;
  businessModel: string;
  marketPosition: string;
  swot: SWOTAnalysis;
  competitors: Competitor[];
  risks: RiskItem[];
  opportunities: OpportunityItem[];
  bullCase: string;
  bearCase: string;
  investmentThesis: string;
  newsSentiment: NewsSentimentItem[];
  industryAnalysis: string;
  sources: Source[];
  growthMetrics: GrowthMetric[];
  riskScore: number; // 0-100
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface Competitor {
  name: string;
  ticker: string;
  marketCap: string;
  peRatio: number;
  revenueGrowth: number;
  advantage: string;
}

export interface RiskItem {
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: string;
}

export interface OpportunityItem {
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  timeframe: string;
}

export interface NewsSentimentItem {
  title: string;
  source: string;
  date: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  summary: string;
  url: string;
}

export interface Source {
  title: string;
  url: string;
  type: 'financial' | 'news' | 'analysis' | 'official';
}

export interface GrowthMetric {
  metric: string;
  value: number;
  fullMark: number;
}

export interface AIProvider {
  name: string;
  analyze: (companyName: string, onStep: (step: AnalysisStep) => void, context?: any, signal?: AbortSignal) => Promise<AnalysisResult>;
}

export interface AnalysisStep {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'complete' | 'error';
  detail?: string;
}

// App state
export interface AnalysisHistory {
  id: string;
  companyName: string;
  ticker: string;
  date: string;
  recommendation: 'INVEST' | 'PASS';
  confidenceScore: number;
  logo: string;
}
