// Stock-related TypeScript types

export type SubscriptionTier = 'free' | 'pro' | 'premium' | 'enterprise'

export interface User {
  id: string
  email: string
  username: string
  fullName: string
  subscriptionTier: SubscriptionTier
  aiAnalysisCount: number
  createdAt: Date
  updatedAt: Date
  settings: UserSettings
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
  language: 'ko' | 'en'
  defaultView: 'grid' | 'list'
}

export interface Stock {
  ticker: string
  companyName: string
  currentPrice: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  sector: string
  lastUpdated: string
}

export interface StockPrice {
  ticker: string
  price: number
  change: number
  changePercent: number
  timestamp: string
}

export interface MarketIndex {
  symbol: string
  name: string
  value: number
  change: number
  changePercent: number
}

export interface MarketOverview {
  indices: MarketIndex[]
  topGainers: Stock[]
  topLosers: Stock[]
  mostActive: Stock[]
  lastUpdated: string
}

export interface StockDetail extends Stock {
  companyNameKo?: string
  industry: string
  description: string
  avgVolume: number
  dayHigh: number
  dayLow: number
  weekHigh52: number
  weekLow52: number
  open: number
  previousClose: number
  pe: number
  eps: number
  dividend?: number
  dividendYield?: number
  beta?: number
}

export interface AIAnalysis extends StockDetail {
  score: number
  recommendation: 'strong_buy' | 'buy' | 'hold' | 'sell' | 'strong_sell'
  confidence: number
  lastUpdated: string
  analyst: string
  methodology: string
  keyMetrics: {
    fundamentalScore: number
    technicalScore: number
    sentimentScore: number
    momentumScore: number
  }
  sectorComparison: {
    sectorAverage: number
    percentile: number
    rank: number
  }
  reasons: string[]
  risks: string[]
  opportunities?: string[]
  priceTarget: number
  timeHorizon: string
  technicalAnalysis?: {
    trend: 'bullish' | 'bearish' | 'neutral'
    support: number[]
    resistance: number[]
    rsi: number
    macd: { value: number; signal: number }
  }
  fundamentalAnalysis?: {
    peRatio: number
    priceToBook: number
    debtToEquity: number
    roe: number
  }
}

export interface WatchlistItem {
  ticker: string
  companyName: string
  currentPrice: number
  change: number
  changePercent: number
  targetPrice?: number
  stopLoss?: number
  addedAt: string
  notes?: string
}

export interface PortfolioHolding {
  ticker: string
  companyName: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  gainLoss: number
  gainLossPercent: number
  addedAt: string
}

export interface Alert {
  id: string
  ticker: string
  companyName: string
  type: 'price_above' | 'price_below' | 'percent_change' | 'volume_spike' | 'ai_signal'
  condition: string
  thresholdValue: number
  currentValue: number
  status: 'active' | 'triggered' | 'expired'
  createdAt: string
  triggeredAt?: string
  note?: string
}

export interface MarketIndex {
  name: string
  value: number
  change: number
  changePercent: number
}

export interface NewsItem {
  id: string
  title: string
  summary: string
  publishedAt: string
  source: string
  url?: string
  ticker?: string
}

export interface TechnicalIndicator {
  name: string
  value: string
  signal: 'buy' | 'sell' | 'neutral'
}

export interface ChartData {
  timestamp: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface PriceUpdate {
  currentPrice: number
  change: number
  changePercent: number
  volume: number
  lastUpdated: string
}