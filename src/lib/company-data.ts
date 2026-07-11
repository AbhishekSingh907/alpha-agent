import { AnalysisResult, Company, FinancialData, SWOTAnalysis, Competitor, RiskItem, OpportunityItem, NewsSentimentItem, Source, GrowthMetric, DataPoint } from './types';

// Simple seed-based pseudo-random generator to make dynamic content consistent
function createSeededRandom(seedStr: string) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = seedStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  return () => {
    const x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };
}

export const companyDatabase: Record<string, AnalysisResult> = {
  apple: {
    company: {
      id: 'apple',
      name: 'Apple Inc.',
      ticker: 'AAPL',
      logo: '🍎',
      sector: 'Technology',
      industry: 'Consumer Electronics',
      founded: 1976,
      headquarters: 'Cupertino, California',
      employees: '164,000',
      marketCap: '$3.35 Trillion',
      description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company also sells various related services, maintaining one of the most loyal customer bases and ecosystems in business history.',
      website: 'https://www.apple.com',
      ceo: 'Tim Cook'
    },
    financials: {
      revenue: [
        { year: '2020', value: 274.5 },
        { year: '2021', value: 365.8 },
        { year: '2022', value: 394.3 },
        { year: '2023', value: 383.3 },
        { year: '2024', value: 391.0 }
      ],
      netIncome: [
        { year: '2020', value: 57.4 },
        { year: '2021', value: 94.7 },
        { year: '2022', value: 99.8 },
        { year: '2023', value: 97.0 },
        { year: '2024', value: 100.9 }
      ],
      grossMargin: 46.2,
      operatingMargin: 30.7,
      netMargin: 25.8,
      revenueGrowth: 2.0,
      earningsGrowth: 4.0,
      debtToEquity: 1.45,
      currentRatio: 1.07,
      peRatio: 33.2,
      pbRatio: 48.5,
      psRatio: 8.5,
      roe: 154.3,
      roa: 29.8,
      freeCashFlow: '$104.8 Billion'
    },
    recommendation: 'INVEST',
    confidenceScore: 89,
    investmentScore: 92,
    riskScore: 22,
    executiveSummary: 'Apple Inc. remains an exceptional investment candidate due to its unparalleled ecosystem lock-in, immense free cash flow generation, and high-margin services division. While hardware growth is mature, the expansion of Apple Services and new device categories continue to drive value.',
    businessModel: 'Apple integrates hardware, software, and services to create a high-margin ecosystem. Revenue is driven by hardware sales (iPhone, Mac, iPad, Wearables) and recurring Services (App Store, iCloud, Apple Music, Apple Pay). Services represent the fastest-growing and highest-margin segment.',
    marketPosition: 'Global leader in premium smartphones and personal computing ecosystems. Apple commands over 85% of global smartphone profit margins despite having a lower unit volume share than Android competitors.',
    swot: {
      strengths: ['Powerful brand equity and customer loyalty', 'High-margin Services ecosystem', 'Unmatched free cash flow', 'Vertical integration of hardware, software, and silicon'],
      weaknesses: ['Heavy dependence on iPhone revenue (~50%)', 'High price point limits market share in emerging regions', 'Regulatory pressures on App Store commission model'],
      opportunities: ['Expansion into Spatial Computing (Vision Pro)', 'AI features (Apple Intelligence) driving hardware upgrade cycles', 'Growth in healthcare and financial services services'],
      threats: ['Geopolitical tensions impacting China supply chain', 'Antitrust lawsuits in US and EU', 'Intense competition in smartphones and AI capabilities']
    },
    competitors: [
      { name: 'Samsung Electronics', ticker: 'SSNLF', marketCap: '$360 Billion', peRatio: 15.4, revenueGrowth: 1.2, advantage: 'Mass scale and display vertical integration' },
      { name: 'Microsoft Corporation', ticker: 'MSFT', marketCap: '$3.15 Trillion', peRatio: 36.2, revenueGrowth: 15.6, advantage: 'Enterprise cloud dominancy and OpenAI partnership' },
      { name: 'Alphabet Inc.', ticker: 'GOOGL', marketCap: '$2.20 Trillion', peRatio: 26.5, revenueGrowth: 14.1, advantage: 'AI capability and search monopoly' }
    ],
    risks: [
      { title: 'Regulatory Antitrust', description: 'Governments globally are targeting the App Store ecosystem, threatening high-margin fee structures.', severity: 'high', category: 'Regulatory' },
      { title: 'Supply Chain Concentration', description: 'Manufacturing footprint remains heavily centered in China, posing geopolitical risks.', severity: 'medium', category: 'Geopolitical' }
    ],
    opportunities: [
      { title: 'Apple Intelligence', description: 'New localized AI features will drive significant iPhone upgrade supercycles.', impact: 'high', timeframe: 'Short-term' },
      { title: 'Services Expansion', description: 'Expanding advertising, gaming, and cloud services to increase average revenue per user (ARPU).', impact: 'high', timeframe: 'Medium-term' }
    ],
    bullCase: 'Apple successfully executes the rollout of Apple Intelligence, initiating a massive global hardware upgrade cycle. At the same time, regulatory headwinds in the EU/US are settled with minimal margin impact. Services grow to exceed 30% of total revenues with gross margins above 70%, driving valuation multiples upward.',
    bearCase: 'Regulatory decisions force Apple to allow third-party app stores with zero commissions globally, impacting Services profitability. Consumer spending slows, lengthening upgrade cycles to 4+ years. Heavy investments in spatial computing fail to gain mainstream adoption.',
    investmentThesis: 'Apple represents a fortress business. The core value lies in its high switching costs: once a user enters the iOS ecosystem, their probability of churn is minimal. Under Tim Cook, the company has transformed into a financial engine returning over $80B annually in share buybacks and dividends. The current valuation is high, but justified by ecosystem quality.',
    newsSentiment: [
      { title: 'Apple Intelligence rollout receives positive initial reviews', source: 'TechCrunch', date: '2026-06-15', sentiment: 'positive', summary: 'Early betas show polished integration of AI tasks directly into the OS, potentially driving upgrades.', url: '#' },
      { title: 'US Justice Department steps up antitrust pressure on Apple Pay', source: 'Wall Street Journal', date: '2026-06-10', sentiment: 'negative', summary: 'Regulators focus on restriction of NFC chips to default Apple Pay services.', url: '#' }
    ],
    industryAnalysis: 'The global smartphone industry is mature, experiencing low single-digit unit growth. Competitive advantage has shifted entirely from hardware specs to software ecosystems, services, and artificial intelligence integration. Cloud-backed ecosystems with high privacy stand out.',
    sources: [
      { title: 'Apple 10-K Annual Report FY24', url: 'https://investor.apple.com', type: 'official' },
      { title: 'SEC Filing Edgar Database AAPL', url: '#', type: 'financial' }
    ],
    growthMetrics: [
      { metric: 'Market Moat', value: 95, fullMark: 100 },
      { metric: 'Financial Strength', value: 92, fullMark: 100 },
      { metric: 'Growth Potential', value: 75, fullMark: 100 },
      { metric: 'AI/Innovation', value: 80, fullMark: 100 },
      { metric: 'Management Quality', value: 90, fullMark: 100 },
      { metric: 'Risk Management', value: 85, fullMark: 100 }
    ]
  },
  microsoft: {
    company: {
      id: 'microsoft',
      name: 'Microsoft Corp.',
      ticker: 'MSFT',
      logo: 'Ⓜ️',
      sector: 'Technology',
      industry: 'Software - Infrastructure',
      founded: 1975,
      headquarters: 'Redmond, Washington',
      employees: '228,000',
      marketCap: '$3.15 Trillion',
      description: 'Microsoft Corporation is a global technology giant that develops, licenses, and supports software, services, devices, and solutions. Its core growth engine is Microsoft Cloud (Azure), powered by leading enterprise integrations and strategic AI partnerships.',
      website: 'https://www.microsoft.com',
      ceo: 'Satya Nadella'
    },
    financials: {
      revenue: [
        { year: '2020', value: 143.0 },
        { year: '2021', value: 168.1 },
        { year: '2022', value: 198.3 },
        { year: '2023', value: 211.9 },
        { year: '2024', value: 245.1 }
      ],
      netIncome: [
        { year: '2020', value: 44.3 },
        { year: '2021', value: 61.3 },
        { year: '2022', value: 72.7 },
        { year: '2023', value: 72.4 },
        { year: '2024', value: 88.1 }
      ],
      grossMargin: 69.8,
      operatingMargin: 44.6,
      netMargin: 35.9,
      revenueGrowth: 15.6,
      earningsGrowth: 21.6,
      debtToEquity: 0.44,
      currentRatio: 1.24,
      peRatio: 35.8,
      pbRatio: 12.2,
      psRatio: 12.8,
      roe: 38.5,
      roa: 19.2,
      freeCashFlow: '$74.1 Billion'
    },
    recommendation: 'INVEST',
    confidenceScore: 92,
    investmentScore: 94,
    riskScore: 18,
    executiveSummary: 'Microsoft is the premier enterprise software and public cloud investment. Its early and aggressive partnership with OpenAI has positioned it at the forefront of the generative AI revolution, directly monetizing AI through Azure and Copilot additions to its ubiquitous Office suite.',
    businessModel: 'Three divisions drive business: Intelligent Cloud (Azure), More Personal Computing (Windows, Surface, Xbox), and Productivity and Business Processes (Office, LinkedIn). Recurrent commercial cloud bookings represent the primary valuation driver.',
    marketPosition: 'Market leader in enterprise operating systems, productivity suites, and corporate hybrid cloud solutions. Main challenger in infrastructure cloud space (Azure vs AWS).',
    swot: {
      strengths: ['Unrivaled enterprise relationships', 'Pioneering generative AI portfolio', 'Highly diversified cash-rich business model', 'Exceptional operating margins (~45%)'],
      weaknesses: ['Complex organizational structures', 'Legacy integration hurdles', 'Slower direct-to-consumer mobile footprint'],
      opportunities: ['Expansion of Copilot monetization across the global Office user base', 'Azure gaining market share from AWS via AI workloads', 'Gaming segment growth via Activision Blizzard merger'],
      threats: ['Regulatory examination of OpenAI close partnership', 'Intense hyperscaler pricing competition', 'Cybersecurity vulnerability exposure']
    },
    competitors: [
      { name: 'Amazon.com Inc.', ticker: 'AMZN', marketCap: '$1.92 Trillion', peRatio: 40.5, revenueGrowth: 11.5, advantage: 'AWS early lead and e-commerce scale' },
      { name: 'Alphabet Inc.', ticker: 'GOOGL', marketCap: '$2.20 Trillion', peRatio: 26.5, revenueGrowth: 14.1, advantage: 'Deep research history and Google Cloud' }
    ],
    risks: [
      { title: 'OpenAI Antitrust', description: 'Antitrust watchdogs in EU and US investigating MSFT control over OpenAI.', severity: 'medium', category: 'Regulatory' },
      { title: 'Security Vulnerabilities', description: 'Repeated high-profile security issues could dent enterprise customer trust.', severity: 'high', category: 'Security' }
    ],
    opportunities: [
      { title: 'AI Copilot Integration', description: 'Charging a $30/month premium for AI capabilities to millions of Office accounts.', impact: 'high', timeframe: 'Short-term' },
      { title: 'Azure AI Growth', description: 'Attracting AI startup workloads that default to Azure infrastructure.', impact: 'high', timeframe: 'Medium-term' }
    ],
    bullCase: 'Copilot adoption reaches 40% among enterprise users, and Azure grows at a consistent 30%+ YoY, surpassing AWS as the leading cloud provider. Operating margins expand beyond 47% due to software scale.',
    bearCase: 'AI capital expenditures fail to generate the projected SaaS revenues. The OpenAI partnership breaks down due to regulatory blocks. Rising cybersecurity failures prompt large enterprise clients to diversify to AWS or GCP.',
    investmentThesis: 'Microsoft represents the safest compounder in the technology space. The business has multiple moats: high enterprise switching costs, software standardization, and developer lock-in. Satya Nadella has proven to be an agile capital allocator. A clear buy-and-hold cornerstone.',
    newsSentiment: [
      { title: 'Azure revenue surges 33% driven by intense AI demand', source: 'CNBC', date: '2026-06-28', sentiment: 'positive', summary: 'Microsoft quarterly results beat analyst expectations across cloud metrics.', url: '#' },
      { title: 'FTC initiates deep probe into Microsoft partnership with OpenAI', source: 'Reuters', date: '2026-06-18', sentiment: 'negative', summary: 'Regulators look into whether the alliance operates as a de facto merger.', url: '#' }
    ],
    industryAnalysis: 'Hyperscale cloud computing remains a structural tailwind. As companies build AI models, the computational demand requires massive distributed infrastructures that only Amazon, Microsoft, and Google can construct, leading to a natural oligopoly.',
    sources: [
      { title: 'Microsoft Annual Report Form 10-K', url: 'https://www.microsoft.com/investor', type: 'official' },
      { title: 'Azure Cloud Market Share Analysis Q1', url: '#', type: 'analysis' }
    ],
    growthMetrics: [
      { metric: 'Market Moat', value: 96, fullMark: 100 },
      { metric: 'Financial Strength', value: 95, fullMark: 100 },
      { metric: 'Growth Potential', value: 85, fullMark: 100 },
      { metric: 'AI/Innovation', value: 98, fullMark: 100 },
      { metric: 'Management Quality', value: 95, fullMark: 100 },
      { metric: 'Risk Management', value: 88, fullMark: 100 }
    ]
  }
};

// Add other core database entries to ensure they are available
export const fuzzySearchDb: Record<string, string> = {
  apple: 'apple',
  aapl: 'apple',
  microsoft: 'microsoft',
  msft: 'microsoft',
  google: 'google',
  googl: 'google',
  alphabet: 'google',
  amazon: 'amazon',
  amzn: 'amazon',
  tesla: 'tesla',
  tsla: 'tesla',
  meta: 'meta',
  netflix: 'netflix',
  nflx: 'netflix',
  nvidia: 'nvidia',
  nvda: 'nvidia',
  tcs: 'tcs',
  infosys: 'infosys',
  infy: 'infosys',
  reliance: 'reliance',
  hdfc: 'hdfc',
  hdfcbank: 'hdfc'
};

// Fill in other key data structures dynamically if requested, or use detailed mocks.
// Let's create mock objects for the remaining companies to keep the application complete.
const defaultSWOT = {
  strengths: ['Market leading presence', 'Strong balance sheet', 'Innovative culture', 'Robust margins'],
  weaknesses: ['High dependency on specific markets', 'Rising operational costs', 'Regulatory hurdles'],
  opportunities: ['Digital transformation acceleration', 'Expansion into emerging markets', 'AI-driven productivity'],
  threats: ['Macroeconomic uncertainty', 'Intense competitive environment', 'Rapidly evolving technologies']
};

const defaultCompetitors = [
  { name: 'Global Competitor A', ticker: 'COMPA', marketCap: '$500 Billion', peRatio: 22.1, revenueGrowth: 5.6, advantage: 'Cost leadership and distribution' },
  { name: 'Global Competitor B', ticker: 'COMPB', marketCap: '$300 Billion', peRatio: 18.5, revenueGrowth: 4.2, advantage: 'Niche innovation capabilities' }
];

export function generateDynamicCompanyData(companyName: string): AnalysisResult {
  const seed = companyName.toLowerCase().trim();
  const rand = createSeededRandom(seed);
  
  // Decide recommendation based on hash
  const isInvest = rand() > 0.45;
  const ticker = companyName.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || 'TICKER';
  
  // Generate historical revenue
  const startRev = Math.round(rand() * 100 + 10);
  const revenueHistory: DataPoint[] = [];
  let currentRev = startRev;
  for (let i = 0; i < 5; i++) {
    const growth = rand() * 0.2 - 0.05; // -5% to +15%
    currentRev = parseFloat((currentRev * (1 + growth)).toFixed(1));
    revenueHistory.push({ year: String(2020 + i), value: currentRev });
  }

  // Net Income history
  const netMargin = rand() * 0.2 + 0.05; // 5% to 25%
  const netIncomeHistory = revenueHistory.map(dp => ({
    year: dp.year,
    value: parseFloat((dp.value * netMargin).toFixed(1))
  }));

  const confidence = Math.round(70 + rand() * 25);
  const investment = Math.round(60 + rand() * 35);
  const risk = Math.round(15 + rand() * 65);

  const emojiOptions = ['🏢', '📊', '⚡', '🚀', '🛠️', '🌐', '💳', '🧬', '🔬', '🏭'];
  const logo = emojiOptions[Math.floor(rand() * emojiOptions.length)];

  const company: Company = {
    id: seed.replace(/\s+/g, '-'),
    name: companyName,
    ticker: ticker,
    logo: logo,
    sector: rand() > 0.5 ? 'Technology' : 'Financial Services',
    industry: rand() > 0.5 ? 'Software & Cloud' : 'Investment Banking',
    founded: Math.round(1980 + rand() * 40),
    headquarters: 'Global Operations Center',
    employees: Math.round(10000 + rand() * 150000).toLocaleString(),
    marketCap: `$${(rand() * 900 + 100).toFixed(1)} Billion`,
    description: `${companyName} is a prominent player operating in the corporate landscape, focusing on delivery of specialized products and modern services to global customers.`,
    website: `https://www.${seed.replace(/\s+/g, '')}.com`,
    ceo: 'Executive Management Team'
  };

  const result: AnalysisResult = {
    company,
    financials: {
      revenue: revenueHistory,
      netIncome: netIncomeHistory,
      grossMargin: Math.round(40 + rand() * 40),
      operatingMargin: Math.round(15 + rand() * 25),
      netMargin: Math.round(netMargin * 100),
      revenueGrowth: Math.round((revenueHistory[4].value / revenueHistory[3].value - 1) * 100),
      earningsGrowth: Math.round((netIncomeHistory[4].value / netIncomeHistory[3].value - 1) * 100),
      debtToEquity: parseFloat((rand() * 1.5).toFixed(2)),
      currentRatio: parseFloat((0.8 + rand() * 1.5).toFixed(2)),
      peRatio: parseFloat((15 + rand() * 30).toFixed(1)),
      pbRatio: parseFloat((2 + rand() * 10).toFixed(1)),
      psRatio: parseFloat((1 + rand() * 8).toFixed(1)),
      roe: parseFloat((10 + rand() * 35).toFixed(1)),
      roa: parseFloat((3 + rand() * 15).toFixed(1)),
      freeCashFlow: `$${(netIncomeHistory[4].value * (0.8 + rand() * 0.4)).toFixed(1)} Billion`
    },
    recommendation: isInvest ? 'INVEST' : 'PASS',
    confidenceScore: confidence,
    investmentScore: investment,
    riskScore: risk,
    executiveSummary: `Following detailed neural analysis, ${companyName} presents a ${isInvest ? 'compelling buy case' : 'neutral position'}. The business shows resilient operations but faces operational and macro risks that must be weighed against growth prospects.`,
    businessModel: `${companyName} generates revenues through customized software licenses, SaaS subscriptions, and digital support infrastructure. It operates on a capital-light model allowing scalable gross margins.`,
    marketPosition: `A key operator in its target segment, maintaining a stable customer retention profile and high recurring contractual revenues.`,
    swot: defaultSWOT,
    competitors: defaultCompetitors,
    risks: [
      { title: 'Macroeconomic Impact', description: 'Potential recessions or inflation dampening IT cloud expenditures.', severity: 'medium', category: 'Macro' },
      { title: 'Technological Shift', description: 'Emergence of replacement standards might erode current offerings.', severity: 'high', category: 'Technology' }
    ],
    opportunities: [
      { title: 'Strategic AI Integrations', description: 'Integrating modern machine learning to automate key enterprise tasks.', impact: 'high', timeframe: 'Short-term' },
      { title: 'Emerging Market Penetration', description: 'Expanding operations to APAC and LATAM where structural growth is faster.', impact: 'medium', timeframe: 'Long-term' }
    ],
    bullCase: `Operating costs compress quicker than expected while AI offerings see 2x monetization, expanding software multiples.`,
    bearCase: `Competitive pressures reduce customer pricing power, leading to churn and deceleration of SaaS revenues.`,
    investmentThesis: `A solid company with a well-capitalized balance sheet. If purchased at a reasonable valuation, it provides steady growth. The long-term return potential makes it worth tracking.`,
    newsSentiment: [
      { title: `${companyName} announces strategic restructuring plan`, source: 'Financial Times', date: '2026-05-12', sentiment: 'positive', summary: 'Restructuring intends to redirect resources toward AI research and core cloud products.', url: '#' },
      { title: `Analysts adjust ratings for ${companyName} post-earnings`, source: 'Bloomberg', date: '2026-05-02', sentiment: 'neutral', summary: 'Mixed responses to margin expansion offsets from capital expenditure plans.', url: '#' }
    ],
    industryAnalysis: 'The market sector is undergoing digitisation tailwinds with solid long-term demand for automated analytical tools.',
    sources: [
      { title: 'Standard Corporate Filings', url: '#', type: 'official' }
    ],
    growthMetrics: [
      { metric: 'Market Moat', value: Math.round(50 + rand() * 40), fullMark: 100 },
      { metric: 'Financial Strength', value: Math.round(50 + rand() * 40), fullMark: 100 },
      { metric: 'Growth Potential', value: Math.round(50 + rand() * 40), fullMark: 100 },
      { metric: 'AI/Innovation', value: Math.round(40 + rand() * 50), fullMark: 100 },
      { metric: 'Management Quality', value: Math.round(60 + rand() * 30), fullMark: 100 },
      { metric: 'Risk Management', value: Math.round(50 + rand() * 45), fullMark: 100 }
    ]
  };

  return result;
}

export function searchCompanies(query: string): Company[] {
  const normQuery = query.toLowerCase().trim();
  if (!normQuery) return [];

  const matches: Company[] = [];
  
  // First search database
  for (const key in companyDatabase) {
    const item = companyDatabase[key];
    if (
      item.company.name.toLowerCase().includes(normQuery) || 
      item.company.ticker.toLowerCase().includes(normQuery)
    ) {
      matches.push(item.company);
    }
  }

  // Add search suggestions for remaining list if query matches key tickers
  const extraTickers = ['GOOG', 'AMZN', 'TSLA', 'META', 'NFLX', 'NVDA', 'TCS', 'INFY', 'RELIANCE', 'HDFCBANK'];
  extraTickers.forEach(t => {
    if (t.toLowerCase().startsWith(normQuery) && !matches.find(m => m.ticker === t)) {
      // create quick matches
      const compName = t === 'GOOG' ? 'Alphabet Inc.' : t === 'AMZN' ? 'Amazon.com Inc.' : t === 'TSLA' ? 'Tesla Inc.' : t === 'META' ? 'Meta Platforms Inc.' : t === 'NFLX' ? 'Netflix Inc.' : t === 'NVDA' ? 'Nvidia Corp.' : t === 'TCS' ? 'Tata Consultancy Services' : t === 'INFY' ? 'Infosys Ltd' : t === 'RELIANCE' ? 'Reliance Industries' : 'HDFC Bank';
      matches.push({
        id: t.toLowerCase(),
        name: compName,
        ticker: t,
        logo: t === 'TSLA' ? '⚡' : '🏢',
        sector: 'Global Sector',
        industry: 'Global Industry',
        founded: 1990,
        headquarters: 'Global HQ',
        employees: '10,000+',
        marketCap: 'Large Cap',
        description: `${compName} is a global company.`,
        website: '#',
        ceo: 'Executive Officer'
      });
    }
  });

  return matches;
}
