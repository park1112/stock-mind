import { NextRequest, NextResponse } from 'next/server'

// Mock market data
const mockMarketData = [
  {
    ticker: 'NVDA',
    companyName: 'NVIDIA Corporation',
    currentPrice: 875.28,
    change: 68.06,
    changePercent: 8.43,
    volume: 98726543,
    marketCap: 2156780000000,
    sector: 'Technology',
    aiScore: 8.5,
    recommendation: 'strong_buy'
  },
  {
    ticker: 'AAPL',
    companyName: 'Apple Inc.',
    currentPrice: 195.89,
    change: -2.22,
    changePercent: -1.12,
    volume: 45823691,
    marketCap: 3024560000000,
    sector: 'Technology',
    aiScore: 7.2,
    recommendation: 'buy'
  },
  {
    ticker: 'MSFT',
    companyName: 'Microsoft Corporation',
    currentPrice: 428.32,
    change: 5.78,
    changePercent: 1.37,
    volume: 23456789,
    marketCap: 3187650000000,
    sector: 'Technology',
    aiScore: 8.0,
    recommendation: 'buy'
  },
  {
    ticker: 'TSLA',
    companyName: 'Tesla Inc.',
    currentPrice: 238.45,
    change: 15.70,
    changePercent: 7.05,
    volume: 127456823,
    marketCap: 756890000000,
    sector: 'Consumer Discretionary',
    aiScore: 6.8,
    recommendation: 'hold'
  },
  {
    ticker: 'GOOGL',
    companyName: 'Alphabet Inc.',
    currentPrice: 138.21,
    change: -4.52,
    changePercent: -3.17,
    volume: 34567891,
    marketCap: 1745230000000,
    sector: 'Communication Services',
    aiScore: 7.5,
    recommendation: 'buy'
  },
  {
    ticker: 'AMD',
    companyName: 'Advanced Micro Devices',
    currentPrice: 178.91,
    change: 10.83,
    changePercent: 6.44,
    volume: 67891234,
    marketCap: 289340000000,
    sector: 'Technology',
    aiScore: 7.8,
    recommendation: 'buy'
  },
  {
    ticker: 'AMZN',
    companyName: 'Amazon.com Inc.',
    currentPrice: 155.42,
    change: 2.34,
    changePercent: 1.53,
    volume: 45678912,
    marketCap: 1632450000000,
    sector: 'Consumer Discretionary',
    aiScore: 6.9,
    recommendation: 'hold'
  },
  {
    ticker: 'META',
    companyName: 'Meta Platforms Inc.',
    currentPrice: 498.23,
    change: 12.45,
    changePercent: 2.56,
    volume: 23456781,
    marketCap: 1265780000000,
    sector: 'Communication Services',
    aiScore: 7.3,
    recommendation: 'buy'
  },
  {
    ticker: 'NFLX',
    companyName: 'Netflix Inc.',
    currentPrice: 601.89,
    change: -8.76,
    changePercent: -1.43,
    volume: 12345678,
    marketCap: 267890000000,
    sector: 'Communication Services',
    aiScore: 6.2,
    recommendation: 'hold'
  },
  {
    ticker: 'INTC',
    companyName: 'Intel Corporation',
    currentPrice: 42.67,
    change: -0.89,
    changePercent: -2.04,
    volume: 89123456,
    marketCap: 182340000000,
    sector: 'Technology',
    aiScore: 5.4,
    recommendation: 'sell'
  }
]

// Generate additional random data for demonstration
const generateRandomStockData = (count: number) => {
  const additionalStocks = []
  const sectors = ['Technology', 'Healthcare', 'Financials', 'Energy', 'Consumer Discretionary', 'Communication Services']
  
  for (let i = 0; i < count; i++) {
    const price = 50 + Math.random() * 500
    const change = (Math.random() - 0.5) * 20
    const changePercent = (change / price) * 100
    
    additionalStocks.push({
      ticker: `STOCK${i + 1}`,
      companyName: `Company ${i + 1} Inc.`,
      currentPrice: parseFloat(price.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 100000000 + 1000000),
      marketCap: Math.floor(Math.random() * 1000000000000 + 10000000000),
      sector: sectors[Math.floor(Math.random() * sectors.length)],
      aiScore: parseFloat((Math.random() * 5 + 5).toFixed(1)),
      recommendation: ['buy', 'hold', 'sell'][Math.floor(Math.random() * 3)]
    })
  }
  
  return additionalStocks
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category') || 'all'
    const search = searchParams.get('search') || ''
    const sortBy = searchParams.get('sortBy') || 'marketCap'
    const sortOrder = searchParams.get('sortOrder') || 'desc'
    const limit = parseInt(searchParams.get('limit') || '50')

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150))

    // Add some random stocks for demonstration
    const allStocks = [...mockMarketData, ...generateRandomStockData(20)]

    let filteredStocks = allStocks

    // Filter by category
    if (category === 'gainers') {
      filteredStocks = filteredStocks.filter(stock => stock.changePercent > 0)
        .sort((a, b) => b.changePercent - a.changePercent)
    } else if (category === 'losers') {
      filteredStocks = filteredStocks.filter(stock => stock.changePercent < 0)
        .sort((a, b) => a.changePercent - b.changePercent)
    } else if (category === 'most-active') {
      filteredStocks = filteredStocks.sort((a, b) => b.volume - a.volume)
    }

    // Filter by search
    if (search) {
      filteredStocks = filteredStocks.filter(stock => 
        stock.ticker.toLowerCase().includes(search.toLowerCase()) ||
        stock.companyName.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sort stocks
    filteredStocks.sort((a, b) => {
      let aValue = a[sortBy as keyof typeof a]
      let bValue = b[sortBy as keyof typeof b]
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = (bValue as string).toLowerCase()
      }
      
      if (sortOrder === 'desc') {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      } else {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      }
    })

    // Limit results
    filteredStocks = filteredStocks.slice(0, limit)

    // Market indices data
    const marketIndices = {
      SP500: {
        name: 'S&P 500',
        value: 4789.45,
        change: 23.67,
        changePercent: 0.50
      },
      NASDAQ: {
        name: 'NASDAQ',
        value: 14956.23,
        change: -45.32,
        changePercent: -0.30
      },
      DOW: {
        name: 'Dow Jones',
        value: 37845.67,
        change: 156.78,
        changePercent: 0.42
      }
    }

    return NextResponse.json({
      stocks: filteredStocks,
      indices: marketIndices,
      totalCount: filteredStocks.length,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching market data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}