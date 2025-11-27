'use client'

import { useEffect, useState } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { useMarketStore } from '@/stores/marketStore'
import { useUserStore } from '@/stores/userStore'
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  DollarSign,
  Brain,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  BarChart3,
  Globe,
  Zap,
  Calendar,
  PieChart,
  Target,
  TrendingFlat,
  AlertCircle,
  Clock,
  Building,
  Briefcase,
  FileText
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, formatVolume, getChangeColor } from '@/lib/utils'

interface MarketIndexData {
  symbol: string
  name: string
  value: number
  change: number
  changePercent: number
}

interface StockData {
  ticker: string
  companyName: string
  price: number
  change: number
  changePercent: number
  volume: number
}

interface SectorData {
  sector: string
  performance: number
  stocks: number
  leaders: string[]
}

interface FutureData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

interface EconomicEvent {
  time: string
  event: string
  importance: 'high' | 'medium' | 'low'
  actual?: string
  forecast?: string
  previous?: string
}

interface SentimentData {
  indicator: string
  value: number
  level: 'extreme_fear' | 'fear' | 'neutral' | 'greed' | 'extreme_greed'
  description: string
}

interface InstitutionalFlow {
  type: string
  volume: number
  direction: 'inflow' | 'outflow'
  change: number
}

export default function Home() {
  const { user } = useUserStore()
  const { indices, getTopGainers, getTopLosers } = useMarketStore()
  
  const [marketIndices] = useState<MarketIndexData[]>([
    { symbol: 'NASDAQ', name: '나스닥', value: 15832.80, change: 125.20, changePercent: 0.80 },
    { symbol: 'S&P500', name: 'S&P 500', value: 4783.45, change: 23.60, changePercent: 0.50 },
    { symbol: 'DOW', name: '다우존스', value: 37715.04, change: -89.20, changePercent: -0.24 },
    { symbol: 'VIX', name: '변동성지수', value: 13.60, change: -0.95, changePercent: -6.53 },
  ])

  const [topGainers] = useState<StockData[]>([
    { ticker: 'NVDA', companyName: 'NVIDIA', price: 875.28, change: 65.32, changePercent: 8.06, volume: 45678900 },
    { ticker: 'TSLA', companyName: 'Tesla', price: 238.45, change: 15.67, changePercent: 7.03, volume: 98765432 },
    { ticker: 'AMD', companyName: 'AMD', price: 178.91, change: 10.23, changePercent: 6.06, volume: 56789012 },
  ])

  const [topLosers] = useState<StockData[]>([
    { ticker: 'AAPL', companyName: 'Apple', price: 195.89, change: -8.45, changePercent: -4.13, volume: 65432109 },
    { ticker: 'GOOGL', companyName: 'Alphabet', price: 138.21, change: -4.67, changePercent: -3.27, volume: 34567890 },
    { ticker: 'META', companyName: 'Meta', price: 485.23, change: -12.34, changePercent: -2.48, volume: 23456789 },
  ])

  const [aiInsights] = useState([
    { ticker: 'NVDA', score: 9.2, recommendation: '강력 매수', reason: 'AI 시장 주도주, 실적 호조' },
    { ticker: 'MSFT', score: 8.5, recommendation: '매수', reason: 'Cloud 성장세, AI 투자 확대' },
    { ticker: 'GOOGL', score: 7.8, recommendation: '보유', reason: '광고 시장 회복, AI 경쟁 심화' },
  ])

  // Expanded Market Data
  const [internationalIndices] = useState<MarketIndexData[]>([
    { symbol: 'NIKKEI', name: '일본 니케이', value: 33486.89, change: 156.78, changePercent: 0.47 },
    { symbol: 'HANGSENG', name: '홍콩 항센', value: 19843.12, change: -89.45, changePercent: -0.45 },
    { symbol: 'FTSE', name: '영국 FTSE', value: 7389.21, change: 23.67, changePercent: 0.32 },
    { symbol: 'DAX', name: '독일 DAX', value: 16789.45, change: 78.23, changePercent: 0.47 }
  ])

  const [futuresData] = useState<FutureData[]>([
    { symbol: 'CL=F', name: 'WTI 원유', price: 78.45, change: 1.23, changePercent: 1.59 },
    { symbol: 'GC=F', name: '금', price: 2034.50, change: -8.70, changePercent: -0.43 },
    { symbol: 'SI=F', name: '은', price: 25.67, change: 0.34, changePercent: 1.34 },
    { symbol: 'NG=F', name: '천연가스', price: 2.89, change: -0.12, changePercent: -3.98 }
  ])

  const [sectorPerformance] = useState<SectorData[]>([
    { sector: 'Technology', performance: 2.34, stocks: 45, leaders: ['NVDA', 'MSFT', 'AAPL'] },
    { sector: 'Healthcare', performance: 1.23, stocks: 32, leaders: ['JNJ', 'PFE', 'UNH'] },
    { sector: 'Finance', performance: 0.89, stocks: 28, leaders: ['JPM', 'BAC', 'WFC'] },
    { sector: 'Energy', performance: -0.67, stocks: 19, leaders: ['XOM', 'CVX', 'COP'] },
    { sector: 'Consumer', performance: -1.23, stocks: 36, leaders: ['AMZN', 'TSLA', 'HD'] },
    { sector: 'Industrials', performance: 0.45, stocks: 24, leaders: ['BA', 'CAT', 'GE'] },
  ])

  const [mostActiveStocks] = useState<StockData[]>([
    { ticker: 'SPY', companyName: 'SPDR S&P 500', price: 478.90, change: 2.34, changePercent: 0.49, volume: 89765432 },
    { ticker: 'QQQ', companyName: 'Invesco QQQ', price: 398.67, change: 4.23, changePercent: 1.08, volume: 67543210 },
    { ticker: 'SQQQ', companyName: 'ProShares UltraPro Short', price: 23.45, change: -1.56, changePercent: -6.24, volume: 45678901 },
  ])

  const [economicEvents] = useState<EconomicEvent[]>([
    { time: '09:30', event: '소비자 물가지수', importance: 'high', forecast: '3.2%', previous: '3.4%' },
    { time: '10:00', event: 'ISM 제조업 지수', importance: 'medium', forecast: '47.8', previous: '46.7' },
    { time: '14:00', event: 'FOMC 회의록', importance: 'high', forecast: '-', previous: '-' },
  ])

  const [marketSentiment] = useState<SentimentData[]>([
    { indicator: 'Fear & Greed Index', value: 68, level: 'greed', description: '탐욕 수준' },
    { indicator: 'VIX', value: 13.6, level: 'neutral', description: '낮은 변동성' },
    { indicator: 'Put/Call Ratio', value: 0.85, level: 'neutral', description: '중립적 옵션 비율' },
  ])

  const [institutionalFlow] = useState<InstitutionalFlow[]>([
    { type: 'ETF 플로우', volume: 2.34, direction: 'inflow', change: 15.6 },
    { type: '뮤추얼 펀드', volume: 1.89, direction: 'inflow', change: 8.9 },
    { type: '헤지펀드', volume: -0.67, direction: 'outflow', change: -12.3 },
  ])

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Compact Header */}
        <div className="bg-gradient-to-r from-primary/10 to-transparent border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">StockMind 마켓 센터</h1>
                <p className="text-neutral-400">실시간 시장 현황 종합 대시보드</p>
              </div>
              {!user && (
                <div className="flex gap-3">
                  <Link href="/register" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition-colors">
                    시작하기
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">

          {/* Market Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* US Indices */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold text-white">미국 주요 지수</h2>
              </div>
              <div className="space-y-3">
                {marketIndices.map((index) => (
                  <div key={index.symbol} className="flex justify-between items-center p-3 hover:bg-neutral-800 rounded transition-colors">
                    <div>
                      <div className="font-medium text-white">{index.symbol}</div>
                      <div className="text-xs text-neutral-400">{index.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{formatNumber(index.value, 2)}</div>
                      <div className={cn("text-xs flex items-center gap-1", getChangeColor(index.change))}>
                        {index.change > 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {formatPercent(index.changePercent)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* International Indices */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="h-5 w-5 text-bullish" />
                <h2 className="text-lg font-semibold text-white">국제 지수</h2>
              </div>
              <div className="space-y-3">
                {internationalIndices.map((index) => (
                  <div key={index.symbol} className="flex justify-between items-center p-3 hover:bg-neutral-800 rounded transition-colors">
                    <div>
                      <div className="font-medium text-white">{index.symbol}</div>
                      <div className="text-xs text-neutral-400">{index.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{formatNumber(index.value, 2)}</div>
                      <div className={cn("text-xs flex items-center gap-1", getChangeColor(index.change))}>
                        {index.change > 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {formatPercent(index.changePercent)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Futures & Commodities */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-warning" />
                <h2 className="text-lg font-semibold text-white">선물 & 원자재</h2>
              </div>
              <div className="space-y-3">
                {futuresData.map((future) => (
                  <div key={future.symbol} className="flex justify-between items-center p-3 hover:bg-neutral-800 rounded transition-colors">
                    <div>
                      <div className="font-medium text-white">{future.symbol}</div>
                      <div className="text-xs text-neutral-400">{future.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{formatCurrency(future.price)}</div>
                      <div className={cn("text-xs flex items-center gap-1", getChangeColor(future.change))}>
                        {future.change > 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {formatPercent(future.changePercent)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        {/* Main Content Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Top Gainers */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-bullish" />
                  상승 TOP
                </h2>
                <Link href="/market" className="text-sm text-primary hover:text-primary/80">
                  더보기 <ChevronRight className="inline h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {topGainers.map((stock) => (
                  <Link 
                    key={stock.ticker}
                    href={`/stocks/${stock.ticker}`}
                    className="block p-3 rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <div className="font-medium text-white">{stock.ticker}</div>
                        <div className="text-xs text-neutral-400">{stock.companyName}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-medium">
                          {formatCurrency(stock.price)}
                        </div>
                        <div className="text-xs text-bullish">
                          {formatPercent(stock.changePercent)}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Top Losers */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-bearish" />
                  하락 TOP
                </h2>
                <Link href="/market" className="text-sm text-primary hover:text-primary/80">
                  더보기 <ChevronRight className="inline h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {topLosers.map((stock) => (
                  <Link 
                    key={stock.ticker}
                    href={`/stocks/${stock.ticker}`}
                    className="block p-3 rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <div className="font-medium text-white">{stock.ticker}</div>
                        <div className="text-xs text-neutral-400">{stock.companyName}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-medium">
                          {formatCurrency(stock.price)}
                        </div>
                        <div className="text-xs text-bearish">
                          {formatPercent(stock.changePercent)}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  AI 추천
                </h2>
                <Link href="/ai-analysis" className="text-sm text-primary hover:text-primary/80">
                  더보기 <ChevronRight className="inline h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {aiInsights.map((insight) => (
                  <Link 
                    key={insight.ticker}
                    href={`/ai-analysis/${insight.ticker}`}
                    className="block p-3 rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-white">{insight.ticker}</div>
                      <div className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        insight.score >= 8 ? "bg-bullish/20 text-bullish" :
                        insight.score >= 6 ? "bg-warning/20 text-warning" :
                        "bg-bearish/20 text-bearish"
                      )}>
                        {insight.score}/10
                      </div>
                    </div>
                    <div className="text-sm text-neutral-300 mb-1">
                      {insight.recommendation}
                    </div>
                    <div className="text-xs text-neutral-400">
                      {insight.reason}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>

          {/* Sector Performance Heatmap */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-white">섹터 성과</h2>
              <span className="text-xs text-neutral-400 ml-auto">일일 변동률 기준</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {sectorPerformance.map((sector) => (
                <div 
                  key={sector.sector} 
                  className={cn(
                    "p-4 rounded-lg border transition-all hover:scale-105",
                    sector.performance > 1.5 ? "bg-bullish/20 border-bullish/30" :
                    sector.performance > 0.5 ? "bg-bullish/10 border-bullish/20" :
                    sector.performance > 0 ? "bg-neutral-800 border-neutral-600" :
                    sector.performance > -0.5 ? "bg-bearish/10 border-bearish/20" :
                    "bg-bearish/20 border-bearish/30"
                  )}
                >
                  <div className="font-medium text-white mb-1">{sector.sector}</div>
                  <div className={cn(
                    "text-lg font-bold mb-2",
                    sector.performance > 0 ? "text-bullish" : "text-bearish"
                  )}>
                    {sector.performance > 0 ? '+' : ''}{sector.performance.toFixed(2)}%
                  </div>
                  <div className="text-xs text-neutral-400 mb-2">{sector.stocks}개 종목</div>
                  <div className="flex gap-1">
                    {sector.leaders.slice(0, 3).map(ticker => (
                      <span key={ticker} className="text-xs bg-neutral-700 px-2 py-1 rounded">{ticker}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Intelligence Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {/* Economic Calendar */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-warning" />
              <h3 className="text-lg font-semibold text-white">경제 캘린더</h3>
            </div>
            <div className="space-y-3">
              {economicEvents.map((event, idx) => (
                <div key={idx} className="p-3 bg-neutral-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-3 w-3 text-neutral-400" />
                    <span className="text-sm text-white font-medium">{event.time}</span>
                    <span className={cn(
                      "px-2 py-1 text-xs rounded",
                      event.importance === 'high' ? 'bg-bearish/20 text-bearish' :
                      event.importance === 'medium' ? 'bg-warning/20 text-warning' :
                      'bg-bullish/20 text-bullish'
                    )}>
                      {event.importance === 'high' ? '높음' : event.importance === 'medium' ? '보통' : '낮음'}
                    </span>
                  </div>
                  <div className="text-sm text-neutral-300 mb-2">{event.event}</div>
                  <div className="flex gap-4 text-xs">
                    <span className="text-neutral-400">예상: {event.forecast}</span>
                    <span className="text-neutral-400">이전: {event.previous}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Sentiment */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-white">시장 센티먼트</h3>
            </div>
            <div className="space-y-4">
              {marketSentiment.map((sentiment, idx) => (
                <div key={idx} className="p-3 bg-neutral-800 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-white">{sentiment.indicator}</span>
                    <span className="text-lg font-bold text-white">{sentiment.value}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "px-2 py-1 rounded text-xs",
                      sentiment.level === 'extreme_greed' ? 'bg-bearish/20 text-bearish' :
                      sentiment.level === 'greed' ? 'bg-warning/20 text-warning' :
                      sentiment.level === 'neutral' ? 'bg-neutral-600 text-neutral-300' :
                      sentiment.level === 'fear' ? 'bg-bullish/20 text-bullish' :
                      'bg-bullish/30 text-bullish'
                    )}>
                      {sentiment.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Flow */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Building className="h-5 w-5 text-bullish" />
              <h3 className="text-lg font-semibold text-white">기관 자금 흐름</h3>
            </div>
            <div className="space-y-3">
              {institutionalFlow.map((flow, idx) => (
                <div key={idx} className="p-3 bg-neutral-800 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-white">{flow.type}</span>
                    <div className="flex items-center gap-1">
                      {flow.direction === 'inflow' ? 
                        <ArrowUpRight className="h-3 w-3 text-bullish" /> :
                        <ArrowDownRight className="h-3 w-3 text-bearish" />
                      }
                      <span className={cn(
                        "text-sm font-medium",
                        flow.direction === 'inflow' ? 'text-bullish' : 'text-bearish'
                      )}>
                        ${Math.abs(flow.volume).toFixed(2)}B
                      </span>
                    </div>
                  </div>
                  <div className={cn(
                    "text-xs",
                    flow.change > 0 ? 'text-bullish' : 'text-bearish'
                  )}>
                    {flow.change > 0 ? '+' : ''}{flow.change.toFixed(1)}% vs 전일
                  </div>
                </div>
              ))}
            </div>
          </div>

          </div>
        
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            StockMind의 핵심 기능
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI 기반 분석</h3>
              <p className="text-neutral-400">
                Claude AI가 실시간으로 주식을 분석하고 투자 점수와 추천을 제공합니다
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">실시간 차트</h3>
              <p className="text-neutral-400">
                실시간 주가 차트와 기술적 지표로 시장 동향을 한눈에 파악하세요
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">포트폴리오 관리</h3>
              <p className="text-neutral-400">
                투자 포트폴리오를 체계적으로 관리하고 수익률을 추적하세요
              </p>
            </div>
          </div>
        </div>
      </div>
    </StockMindLayout>
  )
}

function formatNumber(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}