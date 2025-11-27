'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  TrendingUp, 
  TrendingDown, 
  Star,
  StarOff,
  Brain,
  BarChart3,
  Info,
  DollarSign,
  Activity,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Bell,
  BellOff,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, formatVolume, formatMarketCap, getChangeColor, formatDate } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'
import { useMarketStore } from '@/stores/marketStore'
import { useRealtimePrice } from '@/lib/websocket'
import { AIAnalysis } from '@/types/stock'

interface StockDetailExtended {
  ticker: string
  companyName: string
  companyNameKo: string
  sector: string
  industry: string
  description: string
  price: number
  change: number
  changePercent: number
  volume: number
  avgVolume: number
  marketCap: number
  dayHigh: number
  dayLow: number
  weekHigh52: number
  weekLow52: number
  open: number
  previousClose: number
  pe: number
  eps: number
  dividend: number
  dividendYield: number
  beta: number
}

interface AIAnalysisData {
  score: number
  recommendation: string
  confidence: number
  technicalAnalysis: {
    trend: 'bullish' | 'bearish' | 'neutral'
    support: number[]
    resistance: number[]
    rsi: number
    macd: { value: number; signal: number }
  }
  fundamentalAnalysis: {
    peRatio: number
    priceToBook: number
    debtToEquity: number
    roe: number
  }
  risks: string[]
  opportunities: string[]
}

export default function StockDetailPage() {
  const params = useParams()
  const ticker = params.ticker as string
  const { user } = useUserStore()
  const { watchlist, addToWatchlist, removeFromWatchlist } = useMarketStore()
  
  const [isInWatchlist, setIsInWatchlist] = useState(false)
  const [alertEnabled, setAlertEnabled] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'analysis' | 'technical' | 'news'>('overview')
  const [stockDetail, setStockDetail] = useState<StockDetailExtended | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Real-time price updates
  const { price: realtimePrice, change: realtimeChange, changePercent: realtimeChangePercent } = useRealtimePrice(ticker)

  // Fetch stock data from API
  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/stocks/${ticker}`)
        if (!response.ok) {
          throw new Error('Failed to fetch stock data')
        }
        const data = await response.json()
        
        setStockDetail({
          ticker: data.ticker,
          companyName: data.companyName,
          companyNameKo: data.companyName, // Would need translation in real implementation
          sector: data.sector,
          industry: data.industry,
          description: `${data.companyName}은 ${data.sector} 섹터의 ${data.industry} 업계에서 활동하는 기업입니다.`,
          price: data.currentPrice,
          change: data.change,
          changePercent: data.changePercent,
          volume: data.volume,
          avgVolume: data.averageVolume,
          marketCap: data.marketCap,
          dayHigh: data.historicalData[data.historicalData.length - 1]?.high || data.currentPrice,
          dayLow: data.historicalData[data.historicalData.length - 1]?.low || data.currentPrice,
          weekHigh52: data.high52Week,
          weekLow52: data.low52Week,
          open: data.historicalData[data.historicalData.length - 1]?.open || data.currentPrice,
          previousClose: data.previousClose,
          pe: data.peRatio,
          eps: data.eps,
          dividend: 2.4,
          dividendYield: 0.28,
          beta: data.beta
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    if (ticker) {
      fetchStockData()
    }
  }, [ticker])

  // Mock AI analysis data - would be fetched from API in real implementation
  const [aiAnalysisData] = useState<AIAnalysisData>({
    score: 9.2,
    recommendation: '강력 매수',
    confidence: 0.88,
    technicalAnalysis: {
      trend: 'bullish',
      support: [850, 820, 800],
      resistance: [900, 920, 950],
      rsi: 68.5,
      macd: { value: 12.5, signal: 10.3 }
    },
    fundamentalAnalysis: {
      peRatio: 65.43,
      priceToBook: 25.8,
      debtToEquity: 0.45,
      roe: 44.6
    },
    risks: [
      '높은 밸류에이션으로 인한 조정 위험',
      'AI 시장 경쟁 심화',
      '중국 수출 규제 리스크'
    ],
    opportunities: [
      'AI 시장의 지속적인 성장',
      '데이터센터 GPU 수요 증가',
      '자율주행 기술 발전'
    ]
  })

  const [news] = useState([
    { id: 1, title: 'NVIDIA, 새로운 AI 칩 발표로 주가 급등', time: '2시간 전', source: 'Reuters' },
    { id: 2, title: '애널리스트, NVIDIA 목표주가 상향 조정', time: '5시간 전', source: 'Bloomberg' },
    { id: 3, title: 'AI 데이터센터 투자 확대로 NVIDIA 수혜 예상', time: '8시간 전', source: 'CNBC' },
  ])

  useEffect(() => {
    setIsInWatchlist(watchlist.includes(ticker.toUpperCase()))
  }, [watchlist, ticker])

  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      removeFromWatchlist(ticker.toUpperCase())
    } else {
      addToWatchlist(ticker.toUpperCase())
    }
    setIsInWatchlist(!isInWatchlist)
  }

  const handleAlertToggle = () => {
    setAlertEnabled(!alertEnabled)
  }

  if (loading) {
    return (
      <StockMindLayout>
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">주식 데이터 로딩 중...</h2>
            <p className="text-neutral-400">{ticker} 정보를 가져오고 있습니다.</p>
          </div>
        </div>
      </StockMindLayout>
    )
  }

  if (error || !stockDetail) {
    return (
      <StockMindLayout>
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-bearish/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="h-8 w-8 text-bearish" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">데이터를 불러올 수 없습니다</h2>
            <p className="text-neutral-400 mb-4">{error || '주식 정보를 찾을 수 없습니다.'}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              다시 시도
            </button>
          </div>
        </div>
      </StockMindLayout>
    )
  }

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{stockDetail.ticker}</h1>
                  <span className="px-3 py-1 bg-neutral-800 rounded-lg text-sm text-neutral-300">
                    {stockDetail.sector}
                  </span>
                </div>
                <p className="text-neutral-400">
                  {stockDetail.companyName} ({stockDetail.companyNameKo})
                </p>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleWatchlistToggle}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                    isInWatchlist
                      ? "bg-primary text-white"
                      : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                  )}
                >
                  {isInWatchlist ? <Star className="h-4 w-4 fill-current" /> : <StarOff className="h-4 w-4" />}
                  {isInWatchlist ? '관심종목' : '관심종목 추가'}
                </button>
                <button
                  onClick={handleAlertToggle}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                    alertEnabled
                      ? "bg-warning text-white"
                      : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                  )}
                >
                  {alertEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                  {alertEnabled ? '알림 설정' : '알림 설정'}
                </button>
                <Link
                  href={`/ai-analysis/${ticker}`}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:bg-neutral-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Brain className="h-4 w-4" />
                  AI 분석
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Price Info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <div className="text-4xl font-bold text-white mb-2 flex items-center gap-2">
                  {formatCurrency(realtimePrice !== null ? realtimePrice : stockDetail.price)}
                  {realtimePrice !== null && (
                    <span className="text-xs text-primary bg-primary/20 px-2 py-1 rounded">LIVE</span>
                  )}
                </div>
                <div className={cn("flex items-center gap-2", getChangeColor(realtimeChange !== null ? realtimeChange : stockDetail.change))}>
                  {(realtimeChange !== null ? realtimeChange : stockDetail.change) > 0 ? (
                    <ArrowUpRight className="h-5 w-5" />
                  ) : (
                    <ArrowDownRight className="h-5 w-5" />
                  )}
                  <span className="font-medium">
                    {formatCurrency(Math.abs(realtimeChange !== null ? realtimeChange : stockDetail.change))} ({formatPercent(realtimeChangePercent !== null ? realtimeChangePercent : stockDetail.changePercent)})
                  </span>
                </div>
              </div>
              
              <div>
                <div className="text-sm text-neutral-400 mb-1">당일 범위</div>
                <div className="text-white">
                  L: {formatCurrency(stockDetail.dayLow)} - H: {formatCurrency(stockDetail.dayHigh)}
                </div>
                <div className="mt-2">
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary"
                      style={{
                        marginLeft: `${((stockDetail.dayLow - stockDetail.dayLow) / (stockDetail.dayHigh - stockDetail.dayLow)) * 100}%`,
                        width: `${((stockDetail.price - stockDetail.dayLow) / (stockDetail.dayHigh - stockDetail.dayLow)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <div className="text-sm text-neutral-400 mb-1">거래량</div>
                <div className="text-white font-medium">{formatVolume(stockDetail.volume)}</div>
                <div className="text-xs text-neutral-400">평균: {formatVolume(stockDetail.avgVolume)}</div>
              </div>
              
              <div>
                <div className="text-sm text-neutral-400 mb-1">시가총액</div>
                <div className="text-white font-medium">{formatMarketCap(stockDetail.marketCap)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-neutral-800">
            <nav className="flex gap-8">
              {['overview', 'analysis', 'technical', 'news'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    "py-3 px-1 border-b-2 font-medium text-sm transition-colors",
                    activeTab === tab
                      ? "border-primary text-primary"
                      : "border-transparent text-neutral-400 hover:text-white"
                  )}
                >
                  {tab === 'overview' && '개요'}
                  {tab === 'analysis' && 'AI 분석'}
                  {tab === 'technical' && '기술적 지표'}
                  {tab === 'news' && '뉴스'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-white mb-4">회사 정보</h2>
                <p className="text-neutral-300 mb-6">{stockDetail.description}</p>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">섹터</span>
                    <span className="text-white">{stockDetail.sector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">산업</span>
                    <span className="text-white">{stockDetail.industry}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-white mb-4">주요 지표</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">52주 최고/최저</div>
                    <div className="text-white">
                      {formatCurrency(stockDetail.weekHigh52)} / {formatCurrency(stockDetail.weekLow52)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">P/E Ratio</div>
                    <div className="text-white">{stockDetail.pe.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">EPS</div>
                    <div className="text-white">{formatCurrency(stockDetail.eps)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">배당수익률</div>
                    <div className="text-white">{formatPercent(stockDetail.dividendYield * 100)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">베타</div>
                    <div className="text-white">{stockDetail.beta.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-400 mb-1">시가</div>
                    <div className="text-white">{formatCurrency(stockDetail.open)}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analysis' && (
            <div className="space-y-8">
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    AI 투자 분석
                  </h2>
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "px-4 py-2 rounded-lg font-medium",
                      aiAnalysisData.score >= 8 ? "bg-bullish/20 text-bullish" :
                      aiAnalysisData.score >= 6 ? "bg-warning/20 text-warning" :
                      "bg-bearish/20 text-bearish"
                    )}>
                      점수: {aiAnalysisData.score}/10
                    </div>
                    <div className="px-4 py-2 bg-primary/20 text-primary rounded-lg font-medium">
                      {aiAnalysisData.recommendation}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-white font-medium mb-3">투자 기회</h3>
                    <ul className="space-y-2">
                      {aiAnalysisData.opportunities.map((opp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-bullish mt-0.5" />
                          <span className="text-neutral-300 text-sm">{opp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-3">위험 요소</h3>
                    <ul className="space-y-2">
                      {aiAnalysisData.risks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <TrendingDown className="h-4 w-4 text-bearish mt-0.5" />
                          <span className="text-neutral-300 text-sm">{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'technical' && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-white mb-4">기술적 지표</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-neutral-400 mb-2">추세</div>
                  <div className={cn(
                    "text-lg font-medium",
                    aiAnalysisData.technicalAnalysis.trend === 'bullish' ? "text-bullish" :
                    aiAnalysisData.technicalAnalysis.trend === 'bearish' ? "text-bearish" :
                    "text-neutral-400"
                  )}>
                    {aiAnalysisData.technicalAnalysis.trend === 'bullish' ? '상승 추세' :
                     aiAnalysisData.technicalAnalysis.trend === 'bearish' ? '하락 추세' : '횡보'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-neutral-400 mb-2">RSI</div>
                  <div className="text-lg font-medium text-white">
                    {aiAnalysisData.technicalAnalysis.rsi.toFixed(1)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-neutral-400 mb-2">MACD</div>
                  <div className="text-lg font-medium text-white">
                    {aiAnalysisData.technicalAnalysis.macd.value.toFixed(2)} / {aiAnalysisData.technicalAnalysis.macd.signal.toFixed(2)}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-6">
                <div>
                  <div className="text-sm text-neutral-400 mb-2">지지선</div>
                  <div className="space-y-1">
                    {aiAnalysisData.technicalAnalysis.support.map((level, idx) => (
                      <div key={idx} className="text-white">
                        {formatCurrency(level)}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-neutral-400 mb-2">저항선</div>
                  <div className="space-y-1">
                    {aiAnalysisData.technicalAnalysis.resistance.map((level, idx) => (
                      <div key={idx} className="text-white">
                        {formatCurrency(level)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-white mb-4">최신 뉴스</h2>
              <div className="space-y-4">
                {news.map((item) => (
                  <div key={item.id} className="pb-4 border-b border-neutral-800 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-white font-medium hover:text-primary cursor-pointer">
                        {item.title}
                      </h3>
                      <span className="text-xs text-neutral-400 whitespace-nowrap ml-4">
                        {item.time}
                      </span>
                    </div>
                    <div className="text-sm text-neutral-400">
                      {item.source}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </StockMindLayout>
  )
}