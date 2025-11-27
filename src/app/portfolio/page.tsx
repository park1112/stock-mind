'use client'

import { useState } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Briefcase,
  TrendingUp,
  TrendingDown,
  PieChart,
  DollarSign,
  Plus,
  Minus,
  Calendar,
  BarChart3,
  Info,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, getChangeColor, formatDate } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'

interface PortfolioStock {
  ticker: string
  companyName: string
  shares: number
  avgCost: number
  currentPrice: number
  marketValue: number
  totalGainLoss: number
  totalGainLossPercent: number
  dayChange: number
  dayChangePercent: number
  allocation: number
}

interface Transaction {
  id: string
  ticker: string
  type: 'buy' | 'sell'
  shares: number
  price: number
  total: number
  date: string
  time: string
}

export default function PortfolioPage() {
  const { user } = useUserStore()
  const [activeTab, setActiveTab] = useState<'overview' | 'holdings' | 'performance' | 'transactions'>('overview')
  
  // Mock portfolio data
  const [portfolio] = useState<PortfolioStock[]>([
    {
      ticker: 'NVDA',
      companyName: 'NVIDIA Corporation',
      shares: 50,
      avgCost: 650.00,
      currentPrice: 875.28,
      marketValue: 43764.00,
      totalGainLoss: 11264.00,
      totalGainLossPercent: 34.66,
      dayChange: 3266.00,
      dayChangePercent: 8.06,
      allocation: 28.5
    },
    {
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      shares: 100,
      avgCost: 180.00,
      currentPrice: 195.89,
      marketValue: 19589.00,
      totalGainLoss: 1589.00,
      totalGainLossPercent: 8.83,
      dayChange: -245.00,
      dayChangePercent: -1.23,
      allocation: 12.8
    },
    {
      ticker: 'MSFT',
      companyName: 'Microsoft Corporation',
      shares: 30,
      avgCost: 380.00,
      currentPrice: 428.32,
      marketValue: 12849.60,
      totalGainLoss: 1449.60,
      totalGainLossPercent: 12.71,
      dayChange: 170.10,
      dayChangePercent: 1.34,
      allocation: 8.4
    },
    {
      ticker: 'TSLA',
      companyName: 'Tesla Inc.',
      shares: 75,
      avgCost: 200.00,
      currentPrice: 238.45,
      marketValue: 17883.75,
      totalGainLoss: 2883.75,
      totalGainLossPercent: 19.23,
      dayChange: 1175.25,
      dayChangePercent: 7.03,
      allocation: 11.6
    },
    {
      ticker: 'GOOGL',
      companyName: 'Alphabet Inc.',
      shares: 40,
      avgCost: 145.00,
      currentPrice: 138.21,
      marketValue: 5528.40,
      totalGainLoss: -271.60,
      totalGainLossPercent: -4.68,
      dayChange: -186.80,
      dayChangePercent: -3.27,
      allocation: 3.6
    }
  ])

  const [transactions] = useState<Transaction[]>([
    { id: '1', ticker: 'NVDA', type: 'buy', shares: 10, price: 850.00, total: 8500.00, date: '2024-01-20', time: '10:30' },
    { id: '2', ticker: 'AAPL', type: 'buy', shares: 50, price: 185.00, total: 9250.00, date: '2024-01-18', time: '14:15' },
    { id: '3', ticker: 'TSLA', type: 'sell', shares: 25, price: 245.00, total: 6125.00, date: '2024-01-15', time: '09:45' },
    { id: '4', ticker: 'MSFT', type: 'buy', shares: 30, price: 380.00, total: 11400.00, date: '2024-01-12', time: '11:20' },
    { id: '5', ticker: 'GOOGL', type: 'buy', shares: 40, price: 145.00, total: 5800.00, date: '2024-01-10', time: '15:30' },
  ])

  // Portfolio calculations
  const totalValue = portfolio.reduce((sum, stock) => sum + stock.marketValue, 0)
  const totalCost = portfolio.reduce((sum, stock) => sum + (stock.shares * stock.avgCost), 0)
  const totalGainLoss = totalValue - totalCost
  const totalGainLossPercent = (totalGainLoss / totalCost) * 100
  const dayGainLoss = portfolio.reduce((sum, stock) => sum + stock.dayChange, 0)
  const dayGainLossPercent = (dayGainLoss / (totalValue - dayGainLoss)) * 100

  // Cash balance (mock)
  const cashBalance = 50000
  const totalAssets = totalValue + cashBalance

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Briefcase className="h-8 w-8 text-primary" />
                  포트폴리오
                </h1>
                <p className="text-neutral-400 mt-2">
                  투자 포트폴리오 및 수익 관리
                </p>
              </div>
              <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
                <Plus className="h-5 w-5" />
                거래 추가
              </button>
            </div>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">총 자산</span>
                <DollarSign className="h-4 w-4 text-neutral-500" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {formatCurrency(totalAssets)}
              </div>
              <div className="text-xs text-neutral-400">
                현금: {formatCurrency(cashBalance)}
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">포트폴리오 가치</span>
                <Briefcase className="h-4 w-4 text-neutral-500" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {formatCurrency(totalValue)}
              </div>
              <div className={cn(
                "text-sm font-medium flex items-center gap-1",
                getChangeColor(totalGainLoss)
              )}>
                {totalGainLoss > 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {formatCurrency(Math.abs(totalGainLoss))} ({formatPercent(totalGainLossPercent)})
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">오늘 수익</span>
                <TrendingUp className="h-4 w-4 text-neutral-500" />
              </div>
              <div className={cn(
                "text-3xl font-bold",
                getChangeColor(dayGainLoss)
              )}>
                {formatCurrency(Math.abs(dayGainLoss))}
              </div>
              <div className={cn(
                "text-sm font-medium",
                getChangeColor(dayGainLoss)
              )}>
                {dayGainLoss > 0 ? '+' : ''}{formatPercent(dayGainLossPercent)}
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">보유 종목</span>
                <PieChart className="h-4 w-4 text-neutral-500" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {portfolio.length}
              </div>
              <div className="text-xs text-neutral-400">
                분산 투자 중
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-neutral-800">
            <nav className="flex gap-8">
              {['overview', 'holdings', 'performance', 'transactions'].map((tab) => (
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
                  {tab === 'holdings' && '보유 종목'}
                  {tab === 'performance' && '성과'}
                  {tab === 'transactions' && '거래 내역'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Holdings Chart */}
              <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-white mb-4">포트폴리오 구성</h2>
                <div className="space-y-4">
                  {portfolio.slice(0, 5).map((stock) => (
                    <div key={stock.ticker}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-white font-medium">{stock.ticker}</span>
                          <span className="text-sm text-neutral-400">{stock.allocation.toFixed(1)}%</span>
                        </div>
                        <span className="text-white">{formatCurrency(stock.marketValue)}</span>
                      </div>
                      <div className="w-full bg-neutral-800 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${stock.allocation}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-white mb-4">최근 활동</h2>
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2 rounded-lg",
                          tx.type === 'buy' ? "bg-bullish/20" : "bg-bearish/20"
                        )}>
                          {tx.type === 'buy' ? 
                            <Plus className="h-4 w-4 text-bullish" /> : 
                            <Minus className="h-4 w-4 text-bearish" />
                          }
                        </div>
                        <div>
                          <div className="text-white font-medium">{tx.ticker}</div>
                          <div className="text-xs text-neutral-400">{tx.shares}주</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white">{formatCurrency(tx.total)}</div>
                        <div className="text-xs text-neutral-400">{tx.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'holdings' && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-neutral-800/50">
                  <tr>
                    <th className="text-left px-6 py-4 text-neutral-300 font-medium">종목</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">보유 수량</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">평균 매입가</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">현재가</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">평가금액</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">손익</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">오늘 변동</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {portfolio.map((stock) => (
                    <tr key={stock.ticker} className="hover:bg-neutral-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <Link href={`/stocks/${stock.ticker}`} className="group">
                          <div className="font-medium text-white group-hover:text-primary transition-colors">
                            {stock.ticker}
                          </div>
                          <div className="text-sm text-neutral-400">
                            {stock.companyName}
                          </div>
                        </Link>
                      </td>
                      <td className="text-right px-6 py-4 text-white">
                        {stock.shares}
                      </td>
                      <td className="text-right px-6 py-4 text-white">
                        {formatCurrency(stock.avgCost)}
                      </td>
                      <td className="text-right px-6 py-4 text-white">
                        {formatCurrency(stock.currentPrice)}
                      </td>
                      <td className="text-right px-6 py-4 text-white font-medium">
                        {formatCurrency(stock.marketValue)}
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className={cn(
                          "font-medium",
                          getChangeColor(stock.totalGainLoss)
                        )}>
                          <div>{formatCurrency(Math.abs(stock.totalGainLoss))}</div>
                          <div className="text-sm">{formatPercent(stock.totalGainLossPercent)}</div>
                        </div>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className={cn(
                          "font-medium",
                          getChangeColor(stock.dayChange)
                        )}>
                          <div>{formatCurrency(Math.abs(stock.dayChange))}</div>
                          <div className="text-sm">{formatPercent(stock.dayChangePercent)}</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-neutral-800/50">
                  <tr>
                    <th className="text-left px-6 py-4 text-neutral-300 font-medium">날짜</th>
                    <th className="text-left px-6 py-4 text-neutral-300 font-medium">종목</th>
                    <th className="text-left px-6 py-4 text-neutral-300 font-medium">거래 유형</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">수량</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">가격</th>
                    <th className="text-right px-6 py-4 text-neutral-300 font-medium">총액</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-neutral-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-white">{tx.date}</div>
                        <div className="text-sm text-neutral-400">{tx.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <Link href={`/stocks/${tx.ticker}`} className="text-white hover:text-primary transition-colors font-medium">
                          {tx.ticker}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded text-xs font-medium",
                          tx.type === 'buy' 
                            ? "bg-bullish/20 text-bullish" 
                            : "bg-bearish/20 text-bearish"
                        )}>
                          {tx.type === 'buy' ? '매수' : '매도'}
                        </span>
                      </td>
                      <td className="text-right px-6 py-4 text-white">
                        {tx.shares}
                      </td>
                      <td className="text-right px-6 py-4 text-white">
                        {formatCurrency(tx.price)}
                      </td>
                      <td className="text-right px-6 py-4 text-white font-medium">
                        {formatCurrency(tx.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </StockMindLayout>
  )
}