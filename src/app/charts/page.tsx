'use client'

import { useState } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import StockPriceChart from '@/components/stock/charts/StockPriceChart'
import CandlestickChart from '@/components/stock/charts/CandlestickChart'
import { 
  BarChart3,
  LineChart,
  Search,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  Clock,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, formatVolume, getChangeColor } from '@/lib/utils'

interface TechnicalIndicator {
  name: string
  value: string
  signal: 'buy' | 'sell' | 'neutral'
}

interface MarketStat {
  label: string
  value: string
  change: number
}

export default function ChartsPage() {
  const [selectedTicker, setSelectedTicker] = useState('NVDA')
  const [chartType, setChartType] = useState<'line' | 'candlestick'>('line')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Mock data
  const popularTickers = [
    { ticker: 'NVDA', name: 'NVIDIA', price: 875.28, change: 8.06 },
    { ticker: 'AAPL', name: 'Apple', price: 195.89, change: -1.23 },
    { ticker: 'MSFT', name: 'Microsoft', price: 428.32, change: 1.34 },
    { ticker: 'TSLA', name: 'Tesla', price: 238.45, change: 7.03 },
    { ticker: 'GOOGL', name: 'Alphabet', price: 138.21, change: -3.27 },
    { ticker: 'AMD', name: 'AMD', price: 178.91, change: 6.06 },
  ]

  const technicalIndicators: TechnicalIndicator[] = [
    { name: 'RSI (14)', value: '68.5', signal: 'neutral' },
    { name: 'MACD', value: '12.5', signal: 'buy' },
    { name: 'SMA (20)', value: '850.2', signal: 'buy' },
    { name: 'SMA (50)', value: '820.5', signal: 'buy' },
    { name: 'SMA (200)', value: '750.3', signal: 'buy' },
    { name: 'Bollinger Bands', value: 'Above', signal: 'sell' },
  ]

  const marketStats: MarketStat[] = [
    { label: '시가', value: '$815.00', change: 0 },
    { label: '고가', value: '$880.00', change: 8.06 },
    { label: '저가', value: '$810.50', change: -0.55 },
    { label: '종가', value: '$875.28', change: 7.48 },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery) {
      setSelectedTicker(searchQuery.toUpperCase())
    }
  }

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'buy': return 'text-bullish'
      case 'sell': return 'text-bearish'
      default: return 'text-neutral-400'
    }
  }

  const getSignalBgColor = (signal: string) => {
    switch (signal) {
      case 'buy': return 'bg-bullish/20'
      case 'sell': return 'bg-bearish/20'
      default: return 'bg-neutral-800'
    }
  }

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <BarChart3 className="h-8 w-8 text-primary" />
                  차트 분석
                </h1>
                <p className="text-neutral-400 mt-2">
                  실시간 주가 차트와 기술적 분석
                </p>
              </div>
              
              {/* Search */}
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="종목 코드 입력..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
              </form>
            </div>
          </div>
        </div>

        {/* Popular Tickers */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {popularTickers.map((stock) => (
              <button
                key={stock.ticker}
                onClick={() => setSelectedTicker(stock.ticker)}
                className={cn(
                  "flex-shrink-0 px-4 py-2 rounded-lg border transition-colors",
                  selectedTicker === stock.ticker
                    ? "bg-primary border-primary text-white"
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="text-left">
                    <div className="font-medium">{stock.ticker}</div>
                    <div className="text-xs opacity-70">{stock.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">{formatCurrency(stock.price)}</div>
                    <div className={cn(
                      "text-xs font-medium",
                      getChangeColor(stock.change)
                    )}>
                      {formatPercent(stock.change)}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Chart Section */}
            <div className="lg:col-span-3 space-y-6">
              {/* Chart Type Selector */}
              <div className="flex gap-2">
                <button
                  onClick={() => setChartType('line')}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                    chartType === 'line'
                      ? "bg-primary text-white"
                      : "bg-neutral-900 text-neutral-400 hover:text-white"
                  )}
                >
                  <LineChart className="h-4 w-4" />
                  라인 차트
                </button>
                <button
                  onClick={() => setChartType('candlestick')}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                    chartType === 'candlestick'
                      ? "bg-primary text-white"
                      : "bg-neutral-900 text-neutral-400 hover:text-white"
                  )}
                >
                  <BarChart3 className="h-4 w-4" />
                  캔들스틱
                </button>
              </div>

              {/* Chart */}
              {chartType === 'line' ? (
                <StockPriceChart ticker={selectedTicker} height={400} />
              ) : (
                <CandlestickChart ticker={selectedTicker} height={400} />
              )}

              {/* Market Stats */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">시장 통계</h3>
                <div className="grid grid-cols-4 gap-4">
                  {marketStats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-sm text-neutral-400 mb-1">{stat.label}</div>
                      <div className="text-lg font-medium text-white">{stat.value}</div>
                      {stat.change !== 0 && (
                        <div className={cn(
                          "text-xs font-medium",
                          getChangeColor(stat.change)
                        )}>
                          {formatPercent(stat.change)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Indicators */}
            <div className="space-y-6">
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">기술적 지표</h3>
                <div className="space-y-3">
                  {technicalIndicators.map((indicator) => (
                    <div key={indicator.name} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-white">{indicator.name}</div>
                        <div className="text-xs text-neutral-400">{indicator.value}</div>
                      </div>
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        getSignalBgColor(indicator.signal),
                        getSignalColor(indicator.signal)
                      )}>
                        {indicator.signal === 'buy' ? '매수' : 
                         indicator.signal === 'sell' ? '매도' : '중립'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trading Volume */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">거래 정보</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400">거래량</span>
                    <span className="text-white font-medium">98.7M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400">평균 거래량</span>
                    <span className="text-white font-medium">85.4M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400">거래대금</span>
                    <span className="text-white font-medium">$86.4B</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400">변동성</span>
                    <span className="text-white font-medium">28.5%</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">빠른 메뉴</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors text-left flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      AI 분석 보기
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button className="w-full px-4 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors text-left flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      관심종목 추가
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button className="w-full px-4 py-2 bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors text-left flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      알림 설정
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StockMindLayout>
  )
}