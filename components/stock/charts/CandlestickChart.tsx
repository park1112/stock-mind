'use client'

import { useState, useEffect } from 'react'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface CandleData {
  date: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface CandlestickChartProps {
  ticker: string
  period?: '1D' | '1W' | '1M' | '3M' | '1Y'
  height?: number
}

export default function CandlestickChart({ 
  ticker, 
  period = '1D',
  height = 400 
}: CandlestickChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(period)
  const [candleData, setCandleData] = useState<CandleData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    
    // Generate mock candlestick data
    const generateMockData = () => {
      const dataPoints = selectedPeriod === '1D' ? 78 :
                         selectedPeriod === '1W' ? 7 :
                         selectedPeriod === '1M' ? 30 :
                         selectedPeriod === '3M' ? 90 :
                         252

      const basePrice = 875.28
      const data: CandleData[] = []

      for (let i = 0; i < dataPoints; i++) {
        const date = new Date()
        if (selectedPeriod === '1D') {
          const minutes = i * 5
          date.setHours(9 + Math.floor(minutes / 60), minutes % 60, 0, 0)
        } else {
          date.setDate(date.getDate() - (dataPoints - i))
        }

        const open = basePrice * (1 + (Math.random() - 0.5) * 0.02)
        const close = open * (1 + (Math.random() - 0.5) * 0.02)
        const high = Math.max(open, close) * (1 + Math.random() * 0.01)
        const low = Math.min(open, close) * (1 - Math.random() * 0.01)
        const volume = Math.floor(Math.random() * 10000000) + 1000000

        data.push({
          date: date.toISOString(),
          open,
          high,
          low,
          close,
          volume
        })
      }

      return data
    }

    setTimeout(() => {
      setCandleData(generateMockData())
      setIsLoading(false)
    }, 500)
  }, [selectedPeriod, ticker])

  const periods = ['1D', '1W', '1M', '3M', '1Y']
  
  // Calculate chart dimensions
  const chartWidth = 100 // percentage
  const candleWidth = chartWidth / candleData.length * 0.6
  const maxPrice = Math.max(...candleData.map(d => d.high))
  const minPrice = Math.min(...candleData.map(d => d.low))
  const priceRange = maxPrice - minPrice

  const normalizePrice = (price: number) => {
    return ((maxPrice - price) / priceRange) * height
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
        <h2 className="text-lg font-semibold text-white">캔들스틱 차트</h2>
        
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

      <div className="relative overflow-x-auto">
        <svg 
          width="100%" 
          height={height} 
          className="bg-neutral-950 rounded"
          viewBox={`0 0 ${candleData.length * 20} ${height}`}
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <line
                x1={0}
                y1={height * i / 4}
                x2={candleData.length * 20}
                y2={height * i / 4}
                stroke="#333"
                strokeDasharray="3 3"
              />
              <text
                x={5}
                y={height * i / 4 - 5}
                fill="#666"
                fontSize="10"
              >
                ${(maxPrice - (priceRange * i / 4)).toFixed(2)}
              </text>
            </g>
          ))}

          {/* Candlesticks */}
          {candleData.map((candle, index) => {
            const isGreen = candle.close >= candle.open
            const color = isGreen ? '#26A69A' : '#EF5350'
            const x = index * 20 + 10
            const bodyTop = normalizePrice(Math.max(candle.open, candle.close))
            const bodyBottom = normalizePrice(Math.min(candle.open, candle.close))
            const bodyHeight = Math.abs(bodyBottom - bodyTop) || 1
            const wickTop = normalizePrice(candle.high)
            const wickBottom = normalizePrice(candle.low)

            return (
              <g key={index}>
                {/* Wick */}
                <line
                  x1={x}
                  y1={wickTop}
                  x2={x}
                  y2={wickBottom}
                  stroke={color}
                  strokeWidth="1"
                />
                {/* Body */}
                <rect
                  x={x - 4}
                  y={bodyTop}
                  width={8}
                  height={bodyHeight}
                  fill={isGreen ? color : 'transparent'}
                  stroke={color}
                  strokeWidth="1"
                />
              </g>
            )
          })}
        </svg>
      </div>

      {/* Volume bars */}
      <div className="mt-4 pt-4 border-t border-neutral-800">
        <h3 className="text-sm text-neutral-400 mb-2">거래량</h3>
        <div className="flex items-end gap-1" style={{ height: '60px' }}>
          {candleData.map((candle, index) => {
            const maxVolume = Math.max(...candleData.map(d => d.volume))
            const volumeHeight = (candle.volume / maxVolume) * 60
            const isGreen = candle.close >= candle.open
            
            return (
              <div
                key={index}
                className={cn(
                  "flex-1",
                  isGreen ? "bg-bullish/50" : "bg-bearish/50"
                )}
                style={{ height: `${volumeHeight}px` }}
                title={`Volume: ${(candle.volume / 1000000).toFixed(2)}M`}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}