import { NextRequest, NextResponse } from 'next/server'

// Mock stock data - 실제 환경에서는 Alpha Vantage, IEX Cloud 등의 API를 사용
const mockStockData = {
  'NVDA': {
    ticker: 'NVDA',
    companyName: 'NVIDIA Corporation',
    currentPrice: 875.28,
    previousClose: 807.22,
    change: 68.06,
    changePercent: 8.43,
    volume: 98726543,
    averageVolume: 85432109,
    marketCap: 2156780000000,
    high52Week: 880.00,
    low52Week: 375.15,
    peRatio: 73.25,
    eps: 11.93,
    beta: 1.68,
    lastUpdated: new Date().toISOString(),
    sector: 'Technology',
    industry: 'Semiconductors'
  },
  'AAPL': {
    ticker: 'AAPL',
    companyName: 'Apple Inc.',
    currentPrice: 195.89,
    previousClose: 198.11,
    change: -2.22,
    changePercent: -1.12,
    volume: 45823691,
    averageVolume: 52678432,
    marketCap: 3024560000000,
    high52Week: 199.62,
    low52Week: 164.08,
    peRatio: 29.15,
    eps: 6.72,
    beta: 1.25,
    lastUpdated: new Date().toISOString(),
    sector: 'Technology',
    industry: 'Consumer Electronics'
  },
  'TSLA': {
    ticker: 'TSLA',
    companyName: 'Tesla Inc.',
    currentPrice: 238.45,
    previousClose: 222.75,
    change: 15.70,
    changePercent: 7.05,
    volume: 127456823,
    averageVolume: 98234567,
    marketCap: 756890000000,
    high52Week: 299.29,
    low52Week: 138.80,
    peRatio: 65.42,
    eps: 3.64,
    beta: 2.09,
    lastUpdated: new Date().toISOString(),
    sector: 'Consumer Discretionary',
    industry: 'Auto Manufacturers'
  },
  'MSFT': {
    ticker: 'MSFT',
    companyName: 'Microsoft Corporation',
    currentPrice: 428.32,
    previousClose: 422.54,
    change: 5.78,
    changePercent: 1.37,
    volume: 23456789,
    averageVolume: 28934567,
    marketCap: 3187650000000,
    high52Week: 468.35,
    low52Week: 324.39,
    peRatio: 34.18,
    eps: 12.53,
    beta: 0.89,
    lastUpdated: new Date().toISOString(),
    sector: 'Technology',
    industry: 'Software'
  }
}

// Generate mock historical data
const generateHistoricalData = (ticker: string, days: number = 30) => {
  const data = []
  const basePrice = mockStockData[ticker as keyof typeof mockStockData]?.currentPrice || 100
  let currentPrice = basePrice

  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    // Generate realistic price movement
    const volatility = 0.02 // 2% daily volatility
    const randomChange = (Math.random() - 0.5) * 2 * volatility
    currentPrice = currentPrice * (1 + randomChange)
    
    // Generate OHLC data
    const open = currentPrice * (1 + (Math.random() - 0.5) * 0.01)
    const close = currentPrice
    const high = Math.max(open, close) * (1 + Math.random() * 0.015)
    const low = Math.min(open, close) * (1 - Math.random() * 0.015)
    const volume = Math.floor(Math.random() * 50000000 + 20000000)

    data.push({
      timestamp: date.toISOString(),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume
    })
  }

  return data
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  try {
    const resolvedParams = await params
    const ticker = resolvedParams.ticker.toUpperCase()
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))

    if (!mockStockData[ticker as keyof typeof mockStockData]) {
      return NextResponse.json(
        { error: 'Stock ticker not found' },
        { status: 404 }
      )
    }

    const stockInfo = mockStockData[ticker as keyof typeof mockStockData]
    const historicalData = generateHistoricalData(ticker)

    const response = {
      ...stockInfo,
      historicalData,
      technicals: {
        rsi: Math.random() * 100,
        macd: (Math.random() - 0.5) * 20,
        sma20: stockInfo.currentPrice * (1 + (Math.random() - 0.5) * 0.05),
        sma50: stockInfo.currentPrice * (1 + (Math.random() - 0.5) * 0.08),
        sma200: stockInfo.currentPrice * (1 + (Math.random() - 0.5) * 0.15),
        bollingerUpper: stockInfo.currentPrice * 1.02,
        bollingerLower: stockInfo.currentPrice * 0.98
      },
      news: [
        {
          id: '1',
          title: `${stockInfo.companyName} 실적 발표 예정`,
          summary: '다음 주 실적 발표를 앞두고 있습니다.',
          publishedAt: new Date().toISOString(),
          source: 'StockMind News'
        },
        {
          id: '2',
          title: `${ticker} 주가 분석 리포트`,
          summary: '최근 주가 동향에 대한 전문가 분석입니다.',
          publishedAt: new Date(Date.now() - 86400000).toISOString(),
          source: 'Market Insights'
        }
      ]
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching stock data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}