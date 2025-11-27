// Stock related types
export type SubscriptionTier = 'free' | 'pro' | 'premium' | 'enterprise';

export interface User {
  id: string;
  email: string;
  username?: string;
  fullName?: string;
  avatarUrl?: string;
  subscriptionTier: SubscriptionTier;
  aiAnalysisCount: number;
  createdAt: Date;
  updatedAt: Date;
  settings: UserSettings;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  language: 'ko' | 'en';
  defaultView: 'grid' | 'list';
}

export interface Stock {
  ticker: string;
  companyName: string;
  companyNameKo?: string;
  sector?: string;
  industry?: string;
  marketCap?: number;
  description?: string;
  logoUrl?: string;
  exchange: string;
  lastUpdated: Date;
}

export interface StockPrice {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  timestamp: Date;
}

export interface WatchlistItem {
  id: string;
  userId: string;
  ticker: string;
  stock?: Stock;
  addedAt: Date;
  notes?: string;
  targetPrice?: number;
  stopLoss?: number;
  alertEnabled: boolean;
}

export interface Portfolio {
  id: string;
  userId: string;
  ticker: string;
  stock?: Stock;
  shares: number;
  avgCost: number;
  currentValue?: number;
  totalCost: number;
  createdAt: Date;
  updatedAt: Date;
}

export type AnalysisType = 'full' | 'technical' | 'fundamental' | 'sentiment';
export type Recommendation = 'strong_buy' | 'buy' | 'hold' | 'sell' | 'strong_sell';

export interface AIAnalysis {
  id: string;
  ticker: string;
  userId?: string;
  analysisType: AnalysisType;
  analysisData: {
    summary: string;
    technicalAnalysis?: TechnicalAnalysis;
    fundamentalAnalysis?: FundamentalAnalysis;
    sentimentAnalysis?: SentimentAnalysis;
    risks: Risk[];
    opportunities: string[];
  };
  score: number; // 0-10
  recommendation: Recommendation;
  confidence: number; // 0-1
  createdAt: Date;
  expiresAt: Date;
}

export interface TechnicalAnalysis {
  trend: 'bullish' | 'bearish' | 'neutral';
  support: number[];
  resistance: number[];
  indicators: {
    rsi: number;
    macd: {
      value: number;
      signal: number;
      histogram: number;
    };
    movingAverages: {
      sma20: number;
      sma50: number;
      sma200: number;
    };
  };
}

export interface FundamentalAnalysis {
  peRatio?: number;
  pegRatio?: number;
  priceToBook?: number;
  dividendYield?: number;
  roe?: number;
  roa?: number;
  debtToEquity?: number;
  currentRatio?: number;
  revenueGrowth?: number;
  earningsGrowth?: number;
}

export interface SentimentAnalysis {
  overall: number; // -1 to 1
  news: number;
  social: number;
  analyst: number;
}

export interface Risk {
  category: 'market' | 'company' | 'sector' | 'regulatory';
  severity: 'low' | 'medium' | 'high';
  description: string;
  mitigation?: string;
}

export type AlertType = 'price_above' | 'price_below' | 'percent_change' | 'volume_spike';

export interface PriceAlert {
  id: string;
  userId: string;
  ticker: string;
  alertType: AlertType;
  thresholdValue: number;
  currentValue?: number;
  isActive: boolean;
  triggeredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type TransactionType = 'buy' | 'sell';

export interface Transaction {
  id: string;
  userId: string;
  ticker: string;
  transactionType: TransactionType;
  shares: number;
  price: number;
  totalAmount: number;
  fees: number;
  executedAt: Date;
  notes?: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  timestamp: Date;
}

export interface NewsArticle {
  id: string;
  ticker?: string;
  title: string;
  description?: string;
  url: string;
  source: string;
  publishedAt: Date;
  sentimentScore?: number;
}

export interface ChartData {
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MarketOverview {
  indices: MarketIndex[];
  topGainers: StockPrice[];
  topLosers: StockPrice[];
  mostActive: StockPrice[];
  marketStatus: 'pre-market' | 'open' | 'after-hours' | 'closed';
}