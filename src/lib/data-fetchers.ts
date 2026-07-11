import { companyDatabase, generateDynamicCompanyData } from './company-data';
import { AnalysisResult } from './types';

// In-memory cache
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

// Helper to simulate network delay
const delay = (ms: number, signal?: AbortSignal) => {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
    
    const timeout = setTimeout(resolve, ms);
    
    if (signal) {
      signal.addEventListener('abort', () => {
        clearTimeout(timeout);
        reject(new DOMException('Aborted', 'AbortError'));
      }, { once: true });
    }
  });
};

const withTimeout = async <T>(promise: Promise<T>, ms: number, signal?: AbortSignal): Promise<T> => {
  let timeoutId: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });

  try {
    const result = await Promise.race([promise, timeoutPromise]);
    return result as T;
  } finally {
    clearTimeout(timeoutId!);
  }
};

const getCompanyData = (name: string): AnalysisResult => {
  const normalized = name.toLowerCase().trim();
  return companyDatabase[normalized] 
    || companyDatabase[Object.keys(companyDatabase).find(k => k.includes(normalized) || normalized.includes(k)) || ''] 
    || generateDynamicCompanyData(name);
};

export const fetchCompanyProfile = async (companyName: string, signal?: AbortSignal) => {
  const cacheKey = `profile_${companyName.toLowerCase()}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey)!.data;

  // Simulate API call 200-800ms
  await delay(200 + Math.random() * 600, signal);
  const data = getCompanyData(companyName).company;
  
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
};

export const fetchFinancialData = async (companyName: string, signal?: AbortSignal) => {
  const cacheKey = `financial_${companyName.toLowerCase()}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey)!.data;

  await delay(400 + Math.random() * 800, signal);
  const data = getCompanyData(companyName).financials;
  
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
};

export const fetchLatestNews = async (companyName: string, signal?: AbortSignal) => {
  const cacheKey = `news_${companyName.toLowerCase()}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey)!.data;

  await delay(300 + Math.random() * 700, signal);
  const data = getCompanyData(companyName).newsSentiment;
  
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
};

export const searchCompanyContext = async (companyName: string, signal?: AbortSignal) => {
  const cacheKey = `context_${companyName.toLowerCase()}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey)!.data;

  await delay(500 + Math.random() * 1000, signal);
  const baseData = getCompanyData(companyName);
  const data = {
    competitors: baseData.competitors,
    swot: baseData.swot,
    industryAnalysis: baseData.industryAnalysis,
  };
  
  cache.set(cacheKey, { data, timestamp: Date.now() });
  return data;
};

export const gatherAllDataParallel = async (companyName: string, signal?: AbortSignal) => {
  // Use Promise.allSettled with timeouts for each distinct source
  const [profileResult, financialsResult, newsResult, contextResult] = await Promise.allSettled([
    withTimeout(fetchCompanyProfile(companyName, signal), 5000, signal),
    withTimeout(fetchFinancialData(companyName, signal), 5000, signal),
    withTimeout(fetchLatestNews(companyName, signal), 5000, signal),
    withTimeout(searchCompanyContext(companyName, signal), 5000, signal),
  ]);

  const profile = profileResult.status === 'fulfilled' ? profileResult.value : null;
  const financials = financialsResult.status === 'fulfilled' ? financialsResult.value : null;
  const news = newsResult.status === 'fulfilled' ? newsResult.value : null;
  const context = contextResult.status === 'fulfilled' ? contextResult.value : null;

  if (profileResult.status === 'fulfilled') console.log(`[BACKEND LOG] Company profile fetched for ${companyName}`);
  else console.warn(`[BACKEND ERROR] Profile fetch failed:`, profileResult.reason);

  if (financialsResult.status === 'fulfilled') console.log(`[BACKEND LOG] Financial data fetched for ${companyName}`);
  else console.warn(`[BACKEND ERROR] Financials fetch failed:`, financialsResult.reason);

  if (newsResult.status === 'fulfilled') console.log(`[BACKEND LOG] News fetched for ${companyName}`);
  else console.warn(`[BACKEND ERROR] News fetch failed:`, newsResult.reason);

  if (contextResult.status === 'fulfilled') console.log(`[BACKEND LOG] Context fetched for ${companyName}`);
  else console.warn(`[BACKEND ERROR] Context fetch failed:`, contextResult.reason);

  return { profile, financials, news, context };
};
