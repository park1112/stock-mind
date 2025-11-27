'use client'

import { useState, useEffect } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Star,
  TrendingUp,
  TrendingDown,
  Plus,
  Trash2,
  Bell,
  BellOff,
  Search,
  Filter,
  ChevronRight,
  AlertCircle,
  Edit3,
  Target,
  ShieldAlert
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, getChangeColor } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'
import { useMarketStore } from '@/stores/marketStore'

interface WatchlistStock {
  ticker: string
  companyName: string
  price: number
  change: number
  changePercent: number
  targetPrice?: number
  stopLoss?: number
  notes?: string
  alertEnabled: boolean
  addedAt: string
}

export default function WatchlistPage() {
  const { user } = useUserStore()
  const { watchlist } = useMarketStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingStock, setEditingStock] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'ticker' | 'changePercent' | 'addedAt'>('addedAt')
  
  // Mock watchlist data
  const [watchlistStocks, setWatchlistStocks] = useState<WatchlistStock[]>([
    {
      ticker: 'NVDA',
      companyName: 'NVIDIA Corporation',
      price: 875.28,
      change: 65.32,
      changePercent: 8.06,
      targetPrice: 950,
      stopLoss: 800,
      notes: 'AI 시장 선도주, 장기 보유',
      alertEnabled: true,
      addedAt: '2024-01-15'
    },
    {
      ticker: 'MSFT',
      companyName: 'Microsoft Corporation',
      price: 428.32,
      change: 5.67,
      changePercent: 1.34,
      targetPrice: 450,
      stopLoss: 400,
      notes: '클라우드 성장 예상',
      alertEnabled: true,
      addedAt: '2024-01-10'
    },
    {
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      price: 195.89,
      change: -2.45,
      changePercent: -1.23,
      targetPrice: 210,
      stopLoss: 185,
      notes: 'Vision Pro 출시 모니터링',
      alertEnabled: false,
      addedAt: '2024-01-08'
    },
    {
      ticker: 'TSLA',
      companyName: 'Tesla Inc.',
      price: 238.45,
      change: 15.67,
      changePercent: 7.03,
      targetPrice: 280,
      stopLoss: 220,
      notes: 'EV 시장 성장 관찰',
      alertEnabled: true,
      addedAt: '2024-01-05'
    },
    {
      ticker: 'AMD',
      companyName: 'Advanced Micro Devices',
      price: 178.91,
      change: 10.23,
      changePercent: 6.06,
      targetPrice: 200,
      notes: 'NVIDIA 대체 투자',
      alertEnabled: false,
      addedAt: '2024-01-03'
    }
  ])

  const filteredStocks = watchlistStocks.filter(stock => 
    searchQuery === '' || 
    stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sortedStocks = [...filteredStocks].sort((a, b) => {
    switch (sortBy) {
      case 'ticker':
        return a.ticker.localeCompare(b.ticker)
      case 'changePercent':
        return b.changePercent - a.changePercent
      case 'addedAt':
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      default:
        return 0
    }
  })

  const handleRemoveStock = (ticker: string) => {
    setWatchlistStocks(prev => prev.filter(s => s.ticker !== ticker))
  }

  const handleToggleAlert = (ticker: string) => {
    setWatchlistStocks(prev => prev.map(stock => 
      stock.ticker === ticker 
        ? { ...stock, alertEnabled: !stock.alertEnabled }
        : stock
    ))
  }

  const handleUpdateTargets = (ticker: string, targetPrice?: number, stopLoss?: number) => {
    setWatchlistStocks(prev => prev.map(stock => 
      stock.ticker === ticker 
        ? { ...stock, targetPrice, stopLoss }
        : stock
    ))
    setEditingStock(null)
  }

  const totalValue = sortedStocks.reduce((sum, stock) => sum + stock.price, 0)
  const totalChange = sortedStocks.reduce((sum, stock) => sum + stock.change, 0)
  const avgChangePercent = sortedStocks.length > 0 
    ? sortedStocks.reduce((sum, stock) => sum + stock.changePercent, 0) / sortedStocks.length 
    : 0

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Star className="h-8 w-8 text-warning fill-warning" />
                  관심종목
                </h1>
                <p className="text-neutral-400 mt-2">
                  주식 포트폴리오를 추적하고 알림을 받으세요
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Plus className="h-5 w-5" />
                종목 추가
              </button>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="text-sm text-neutral-400 mb-1">총 종목수</div>
              <div className="text-2xl font-bold text-white">{sortedStocks.length}</div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="text-sm text-neutral-400 mb-1">평균 수익률</div>
              <div className={cn(
                "text-2xl font-bold",
                getChangeColor(avgChangePercent)
              )}>
                {formatPercent(avgChangePercent)}
              </div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="text-sm text-neutral-400 mb-1">목표가 도달</div>
              <div className="text-2xl font-bold text-bullish">
                {sortedStocks.filter(s => s.targetPrice && s.price >= s.targetPrice).length}
              </div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
              <div className="text-sm text-neutral-400 mb-1">손절가 경고</div>
              <div className="text-2xl font-bold text-bearish">
                {sortedStocks.filter(s => s.stopLoss && s.price <= s.stopLoss).length}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="종목 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('ticker')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  sortBy === 'ticker'
                    ? "bg-primary text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                종목명
              </button>
              <button
                onClick={() => setSortBy('changePercent')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  sortBy === 'changePercent'
                    ? "bg-primary text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                등락률
              </button>
              <button
                onClick={() => setSortBy('addedAt')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  sortBy === 'addedAt'
                    ? "bg-primary text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                추가일
              </button>
            </div>
          </div>
        </div>

        {/* Watchlist Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          {sortedStocks.length === 0 ? (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-12 text-center">
              <Star className="h-12 w-12 text-neutral-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                관심종목이 비어있습니다
              </h3>
              <p className="text-neutral-400 mb-6">
                새로운 종목을 추가하여 포트폴리오를 관리해보세요
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                첫 종목 추가하기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sortedStocks.map((stock) => (
                <div key={stock.ticker} className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Link href={`/stocks/${stock.ticker}`} className="group">
                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                          {stock.ticker}
                        </h3>
                        <p className="text-sm text-neutral-400">{stock.companyName}</p>
                      </Link>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleToggleAlert(stock.ticker)}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          stock.alertEnabled
                            ? "bg-warning/20 text-warning"
                            : "bg-neutral-800 text-neutral-400 hover:text-white"
                        )}
                      >
                        {stock.alertEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => setEditingStock(editingStock === stock.ticker ? null : stock.ticker)}
                        className="p-2 bg-neutral-800 text-neutral-400 hover:text-white rounded-lg transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleRemoveStock(stock.ticker)}
                        className="p-2 bg-neutral-800 text-neutral-400 hover:text-bearish rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl font-bold text-white">
                        {formatCurrency(stock.price)}
                      </span>
                      <span className={cn(
                        "text-sm font-medium flex items-center gap-1",
                        getChangeColor(stock.change)
                      )}>
                        {stock.change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        {formatCurrency(Math.abs(stock.change))} ({formatPercent(stock.changePercent)})
                      </span>
                    </div>
                  </div>

                  {editingStock === stock.ticker ? (
                    <div className="space-y-3 mb-4">
                      <div>
                        <label className="text-sm text-neutral-400">목표가</label>
                        <input
                          type="number"
                          defaultValue={stock.targetPrice}
                          onChange={(e) => handleUpdateTargets(
                            stock.ticker,
                            parseFloat(e.target.value),
                            stock.stopLoss
                          )}
                          className="w-full mt-1 px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                          placeholder="목표가 입력"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-neutral-400">손절가</label>
                        <input
                          type="number"
                          defaultValue={stock.stopLoss}
                          onChange={(e) => handleUpdateTargets(
                            stock.ticker,
                            stock.targetPrice,
                            parseFloat(e.target.value)
                          )}
                          className="w-full mt-1 px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-primary"
                          placeholder="손절가 입력"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {stock.targetPrice && (
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-bullish" />
                          <div>
                            <div className="text-xs text-neutral-400">목표가</div>
                            <div className="text-sm text-white">{formatCurrency(stock.targetPrice)}</div>
                          </div>
                        </div>
                      )}
                      {stock.stopLoss && (
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="h-4 w-4 text-bearish" />
                          <div>
                            <div className="text-xs text-neutral-400">손절가</div>
                            <div className="text-sm text-white">{formatCurrency(stock.stopLoss)}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {stock.notes && (
                    <div className="mb-4">
                      <p className="text-sm text-neutral-300 italic">&ldquo;{stock.notes}&rdquo;</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>추가일: {stock.addedAt}</span>
                    <Link
                      href={`/stocks/${stock.ticker}`}
                      className="flex items-center gap-1 hover:text-primary transition-colors"
                    >
                      상세 보기 <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </StockMindLayout>
  )
}