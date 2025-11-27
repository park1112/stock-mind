'use client'

import { useState, useEffect } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'
import { formatCurrency, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface ChartData {
  time: string
  price: number
  volume: number
}

interface StockPriceChartProps {
  ticker: string
  period?: '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL'
  height?: number
  showVolume?: boolean
}

export default function StockPriceChart({ 
  ticker, 
  period = '1D',
  height = 400,
  showVolume = false 
}: StockPriceChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(period)
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Generate mock data based on period
  useEffect(() => {
    setIsLoading(true)
    
    // Mock data generation
    const generateMockData = () => {
      const dataPoints = selectedPeriod === '1D' ? 78 : // 5분 간격 (9:30 AM - 4:00 PM)
                         selectedPeriod === '1W' ? 35 : // 30분 간격
                         selectedPeriod === '1M' ? 30 : // 일간
                         selectedPeriod === '3M' ? 90 : // 일간
                         selectedPeriod === '1Y' ? 252 : // 일간
                         500 // ALL

      const basePrice = 875.28
      const volatility = 0.02
      const trend = 0.0001
      const data: ChartData[] = []

      for (let i = 0; i < dataPoints; i++) {
        const randomChange = (Math.random() - 0.5) * volatility
        const trendChange = trend * i
        const price = basePrice * (1 + randomChange + trendChange)
        
        let time: string
        if (selectedPeriod === '1D') {
          const minutes = i * 5
          const hours = Math.floor(minutes / 60) + 9
          const mins = minutes % 60
          time = `${hours}:${mins.toString().padStart(2, '0')}`
        } else {
          const date = new Date()
          date.setDate(date.getDate() - (dataPoints - i))
          time = formatDate(date, 'short')
        }

        data.push({
          time,
          price: parseFloat(price.toFixed(2)),
          volume: Math.floor(Math.random() * 10000000) + 1000000
        })
      }

      return data
    }

    setTimeout(() => {
      setChartData(generateMockData())
      setIsLoading(false)
    }, 500)
  }, [selectedPeriod, ticker])

  const periods = ['1D', '1W', '1M', '3M', '1Y', 'ALL']
  
  const lastPrice = chartData[chartData.length - 1]?.price || 0
  const firstPrice = chartData[0]?.price || 0
  const priceChange = lastPrice - firstPrice
  const priceChangePercent = firstPrice ? ((priceChange / firstPrice) * 100) : 0
  const isPositive = priceChange >= 0

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-3">
          <p className="text-xs text-neutral-400 mb-1">{label}</p>
          <p className="text-sm font-medium text-white">
            {formatCurrency(payload[0].value)}
          </p>
          {showVolume && payload[1] && (
            <p className="text-xs text-neutral-400 mt-1">
              거래량: {(payload[1].value / 1000000).toFixed(2)}M
            </p>
          )}
        </div>
      )
    }
    return null
  }

  if (isLoading) {
    return (
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-neutral-800 rounded w-1/4 mb-4"></div>
          <div className={`h-[${height}px] bg-neutral-800 rounded`}></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">주가 차트</h2>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">
              {formatCurrency(lastPrice)}
            </span>
            <span className={cn(
              "text-sm font-medium",
              isPositive ? "text-bullish" : "text-bearish"
            )}>
              {isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}%
            </span>
          </div>
        </div>
        
        <div className="flex gap-1 bg-neutral-800 p-1 rounded-lg">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPeriod(p as any)}
              className={cn(
                "px-3 py-1 rounded text-sm font-medium transition-colors",
                selectedPeriod === p
                  ? "bg-primary text-white"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop 
                offset="5%" 
                stopColor={isPositive ? "#26A69A" : "#EF5350"} 
                stopOpacity={0.3}
              />
              <stop 
                offset="95%" 
                stopColor={isPositive ? "#26A69A" : "#EF5350"} 
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="time" 
            stroke="#666"
            tick={{ fill: '#999', fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            stroke="#666"
            tick={{ fill: '#999', fontSize: 12 }}
            domain={['dataMin - 10', 'dataMax + 10']}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine 
            y={firstPrice} 
            stroke="#666" 
            strokeDasharray="3 3" 
            label={{ value: "Open", fill: "#999", fontSize: 10 }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke={isPositive ? "#26A69A" : "#EF5350"}
            strokeWidth={2}
            fill="url(#colorPrice)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}