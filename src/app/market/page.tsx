'use client'

import { useState, useEffect } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  ChevronUp,
  ChevronDown,
  ArrowUpDown
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, formatVolume, formatMarketCap, getChangeColor } from '@/lib/utils'

type SortField = 'ticker' | 'price' | 'changePercent' | 'volume' | 'marketCap'
type SortOrder = 'asc' | 'desc'
type FilterCategory = 'all' | 'gainers' | 'losers' | 'mostActive'

interface StockData {
  ticker: string
  companyName: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  dayHigh: number
  dayLow: number
  sector: string
}

const mockStocks: StockData[] = [
  { ticker: 'AAPL', companyName: 'Apple Inc.', price: 195.89, change: -2.45, changePercent: -1.23, volume: 65432109, marketCap: 3012000000000, dayHigh: 198.50, dayLow: 194.30, sector: 'Technology' },
  { ticker: 'MSFT', companyName: 'Microsoft Corporation', price: 428.32, change: 5.67, changePercent: 1.34, volume: 23456789, marketCap: 3180000000000, dayHigh: 430.00, dayLow: 425.10, sector: 'Technology' },
  { ticker: 'GOOGL', companyName: 'Alphabet Inc.', price: 138.21, change: -4.67, changePercent: -3.27, volume: 34567890, marketCap: 1740000000000, dayHigh: 143.50, dayLow: 137.80, sector: 'Technology' },
  { ticker: 'AMZN', companyName: 'Amazon.com Inc.', price: 184.30, change: 3.21, changePercent: 1.77, volume: 45678901, marketCap: 1910000000000, dayHigh: 185.90, dayLow: 181.20, sector: 'Consumer Cyclical' },
  { ticker: 'NVDA', companyName: 'NVIDIA Corporation', price: 875.28, change: 65.32, changePercent: 8.06, volume: 98765432, marketCap: 2160000000000, dayHigh: 880.00, dayLow: 810.50, sector: 'Technology' },
  { ticker: 'META', companyName: 'Meta Platforms Inc.', price: 485.23, change: -12.34, changePercent: -2.48, volume: 23456789, marketCap: 1240000000000, dayHigh: 498.00, dayLow: 483.50, sector: 'Technology' },
  { ticker: 'TSLA', companyName: 'Tesla Inc.', price: 238.45, change: 15.67, changePercent: 7.03, volume: 87654321, marketCap: 759000000000, dayHigh: 242.00, dayLow: 223.50, sector: 'Consumer Cyclical' },
  { ticker: 'BRK.B', companyName: 'Berkshire Hathaway', price: 412.67, change: -1.23, changePercent: -0.30, volume: 3456789, marketCap: 885000000000, dayHigh: 414.50, dayLow: 411.20, sector: 'Financial' },
  { ticker: 'JPM', companyName: 'JPMorgan Chase', price: 198.45, change: 2.34, changePercent: 1.19, volume: 12345678, marketCap: 575000000000, dayHigh: 199.80, dayLow: 196.30, sector: 'Financial' },
  { ticker: 'V', companyName: 'Visa Inc.', price: 275.89, change: 3.45, changePercent: 1.27, volume: 6789012, marketCap: 570000000000, dayHigh: 277.50, dayLow: 272.30, sector: 'Financial' },
  { ticker: 'AMD', companyName: 'Advanced Micro Devices', price: 178.91, change: 10.23, changePercent: 6.06, volume: 56789012, marketCap: 289000000000, dayHigh: 182.00, dayLow: 168.50, sector: 'Technology' },
  { ticker: 'NFLX', companyName: 'Netflix Inc.', price: 678.90, change: -8.90, changePercent: -1.29, volume: 4567890, marketCap: 298000000000, dayHigh: 688.00, dayLow: 675.50, sector: 'Communication' },
]

export default function MarketPage() {
  const [stocks, setStocks] = useState<StockData[]>(mockStocks)
  const [filteredStocks, setFilteredStocks] = useState<StockData[]>(mockStocks)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('marketCap')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all')
  const [selectedSector, setSelectedSector] = useState<string>('all')

  const sectors = ['all', 'Technology', 'Financial', 'Consumer Cyclical', 'Communication', 'Healthcare', 'Energy']

  useEffect(() => {
    let filtered = [...stocks]

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(stock => 
        stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply category filter
    if (filterCategory === 'gainers') {
      filtered = filtered.filter(stock => stock.changePercent > 0)
    } else if (filterCategory === 'losers') {
      filtered = filtered.filter(stock => stock.changePercent < 0)
    } else if (filterCategory === 'mostActive') {
      filtered = [...filtered].sort((a, b) => b.volume - a.volume).slice(0, 10)
    }

    // Apply sector filter
    if (selectedSector !== 'all') {
      filtered = filtered.filter(stock => stock.sector === selectedSector)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: number
      let bValue: number

      switch (sortField) {
        case 'ticker':
          return sortOrder === 'asc' 
            ? a.ticker.localeCompare(b.ticker)
            : b.ticker.localeCompare(a.ticker)
        case 'price':
          aValue = a.price
          bValue = b.price
          break
        case 'changePercent':
          aValue = a.changePercent
          bValue = b.changePercent
          break
        case 'volume':
          aValue = a.volume
          bValue = b.volume
          break
        case 'marketCap':
          aValue = a.marketCap
          bValue = b.marketCap
          break
        default:
          return 0
      }

      if (sortOrder === 'asc') {
        return aValue - bValue
      } else {
        return bValue - aValue
      }
    })

    setFilteredStocks(filtered)
  }, [stocks, searchQuery, sortField, sortOrder, filterCategory, selectedSector])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4 text-neutral-500" />
    }
    return sortOrder === 'asc' 
      ? <ChevronUp className="h-4 w-4 text-primary" />
      : <ChevronDown className="h-4 w-4 text-primary" />
  }

  return (
    <StockMindLayout>
      <div className="min-h-screen bg-neutral-950">
        {/* Header */}
        <div className="border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <h1 className="text-3xl font-bold text-white">실시간 시장</h1>
            <p className="text-neutral-400 mt-2">NASDAQ 주식의 실시간 가격 정보와 시장 동향</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="종목 코드 또는 회사명 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilterCategory('all')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  filterCategory === 'all'
                    ? "bg-primary text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                전체
              </button>
              <button
                onClick={() => setFilterCategory('gainers')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  filterCategory === 'gainers'
                    ? "bg-bullish text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                <TrendingUp className="inline h-4 w-4 mr-1" />
                상승
              </button>
              <button
                onClick={() => setFilterCategory('losers')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  filterCategory === 'losers'
                    ? "bg-bearish text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                <TrendingDown className="inline h-4 w-4 mr-1" />
                하락
              </button>
              <button
                onClick={() => setFilterCategory('mostActive')}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  filterCategory === 'mostActive'
                    ? "bg-primary text-white"
                    : "bg-neutral-900 text-neutral-400 hover:text-white"
                )}
              >
                <Activity className="inline h-4 w-4 mr-1" />
                거래량
              </button>
            </div>

            {/* Sector Filter */}
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white focus:outline-none focus:border-primary"
            >
              {sectors.map(sector => (
                <option key={sector} value={sector}>
                  {sector === 'all' ? '모든 섹터' : sector}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stock Table */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-800/50">
                  <tr>
                    <th className="text-left px-6 py-4">
                      <button
                        onClick={() => handleSort('ticker')}
                        className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium"
                      >
                        종목
                        {getSortIcon('ticker')}
                      </button>
                    </th>
                    <th className="text-right px-6 py-4">
                      <button
                        onClick={() => handleSort('price')}
                        className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium ml-auto"
                      >
                        현재가
                        {getSortIcon('price')}
                      </button>
                    </th>
                    <th className="text-right px-6 py-4">
                      <button
                        onClick={() => handleSort('changePercent')}
                        className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium ml-auto"
                      >
                        등락률
                        {getSortIcon('changePercent')}
                      </button>
                    </th>
                    <th className="text-right px-6 py-4">
                      <button
                        onClick={() => handleSort('volume')}
                        className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium ml-auto"
                      >
                        거래량
                        {getSortIcon('volume')}
                      </button>
                    </th>
                    <th className="text-right px-6 py-4">
                      <button
                        onClick={() => handleSort('marketCap')}
                        className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium ml-auto"
                      >
                        시가총액
                        {getSortIcon('marketCap')}
                      </button>
                    </th>
                    <th className="text-right px-6 py-4">
                      <span className="text-neutral-300 font-medium">당일 범위</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {filteredStocks.map((stock) => (
                    <tr key={stock.ticker} className="hover:bg-neutral-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <Link href={`/stocks/${stock.ticker}`} className="block">
                          <div className="font-medium text-white hover:text-primary transition-colors">
                            {stock.ticker}
                          </div>
                          <div className="text-sm text-neutral-400">
                            {stock.companyName}
                          </div>
                        </Link>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className="text-white font-medium">
                          {formatCurrency(stock.price)}
                        </div>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className={cn(
                          "font-medium",
                          getChangeColor(stock.change)
                        )}>
                          <div>{formatCurrency(Math.abs(stock.change))}</div>
                          <div className="text-sm">{formatPercent(stock.changePercent)}</div>
                        </div>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className="text-white">
                          {formatVolume(stock.volume)}
                        </div>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className="text-white">
                          {formatMarketCap(stock.marketCap)}
                        </div>
                      </td>
                      <td className="text-right px-6 py-4">
                        <div className="text-xs">
                          <div className="text-neutral-400">H: {formatCurrency(stock.dayHigh)}</div>
                          <div className="text-neutral-400">L: {formatCurrency(stock.dayLow)}</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </StockMindLayout>
  )
}