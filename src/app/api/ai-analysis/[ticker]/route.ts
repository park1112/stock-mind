import { NextRequest, NextResponse } from 'next/server'

// Mock AI analysis data
const generateAIAnalysis = (ticker: string) => {
  const analysisTemplates = {
    'NVDA': {
      score: 8.5,
      recommendation: 'strong_buy',
      confidence: 0.87,
      reasons: [
        'AI 및 데이터센터 수요 지속 증가',
        '강력한 기술적 우위와 시장 지배력',
        '차세대 GPU 아키텍처 출시 예정',
        '클라우드 컴퓨팅 시장 확장 수혜'
      ],
      risks: [
        '높은 밸류에이션 부담',
        '반도체 업계 사이클 리스크',
        '중국 시장 규제 불확실성'
      ],
      priceTarget: 950,
      timeHorizon: '12개월'
    },
    'AAPL': {
      score: 7.2,
      recommendation: 'buy',
      confidence: 0.78,
      reasons: [
        '아이폰 15 시리즈 판매 호조',
        '서비스 사업 성장 지속',
        '생태계 확장을 통한 고객 충성도',
        '배당 및 자사주 매입 프로그램'
      ],
      risks: [
        '중국 시장에서의 경쟁 심화',
        '하드웨어 시장 성장 둔화',
        '규제 압박 증가'
      ],
      priceTarget: 210,
      timeHorizon: '12개월'
    },
    'TSLA': {
      score: 6.8,
      recommendation: 'hold',
      confidence: 0.65,
      reasons: [
        '전기차 시장 성장 지속',
        '자율주행 기술 개발 진전',
        '에너지 저장 사업 확장',
        '제조 효율성 개선'
      ],
      risks: [
        '전기차 경쟁 심화',
        '일론 머스크 리스크',
        '높은 밸류에이션',
        '자율주행 기술 상용화 지연 가능성'
      ],
      priceTarget: 260,
      timeHorizon: '12개월'
    },
    'MSFT': {
      score: 8.0,
      recommendation: 'buy',
      confidence: 0.82,
      reasons: [
        'Azure 클라우드 사업 성장 가속화',
        'AI 통합으로 제품 경쟁력 강화',
        '안정적인 구독 기반 수익 모델',
        'OpenAI 파트너십을 통한 AI 리더십'
      ],
      risks: [
        '클라우드 시장 경쟁 심화',
        'AI 투자 비용 증가',
        '규제 압박 가능성'
      ],
      priceTarget: 470,
      timeHorizon: '12개월'
    }
  }

  // Default analysis for unknown tickers
  const defaultAnalysis = {
    score: 5.0 + Math.random() * 4, // Random score between 5-9
    recommendation: ['buy', 'hold', 'sell'][Math.floor(Math.random() * 3)],
    confidence: 0.5 + Math.random() * 0.4, // Random confidence 0.5-0.9
    reasons: [
      '기본적 분석 결과 양호',
      '시장 환경 개선 기대',
      '업계 전망 긍정적'
    ],
    risks: [
      '시장 변동성 확대',
      '거시경제 불확실성',
      '업종별 리스크 존재'
    ],
    priceTarget: 100 + Math.random() * 400,
    timeHorizon: '12개월'
  }

  const analysis = analysisTemplates[ticker as keyof typeof analysisTemplates] || {
    ...defaultAnalysis,
    score: parseFloat(defaultAnalysis.score.toFixed(1)),
    priceTarget: parseFloat(defaultAnalysis.priceTarget.toFixed(2))
  }

  return {
    ticker,
    ...analysis,
    lastUpdated: new Date().toISOString(),
    analyst: 'StockMind AI',
    methodology: 'Multi-factor quantitative analysis with sentiment analysis',
    keyMetrics: {
      fundamentalScore: Math.random() * 10,
      technicalScore: Math.random() * 10,
      sentimentScore: Math.random() * 10,
      momentumScore: Math.random() * 10
    },
    sectorComparison: {
      sectorAverage: Math.random() * 10,
      percentile: Math.floor(Math.random() * 100),
      rank: Math.floor(Math.random() * 50) + 1
    }
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  try {
    const resolvedParams = await params
    const ticker = resolvedParams.ticker.toUpperCase()
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 200))

    const analysis = generateAIAnalysis(ticker)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Error generating AI analysis:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  try {
    const resolvedParams = await params
    const ticker = resolvedParams.ticker.toUpperCase()
    const body = await request.json()
    
    // This would typically decrement the user's AI analysis count
    // and store the analysis request in the database
    
    // For now, just return the analysis
    const analysis = generateAIAnalysis(ticker)
    
    return NextResponse.json({
      ...analysis,
      requestedAt: new Date().toISOString(),
      cost: 1 // Cost 1 AI analysis credit
    })
  } catch (error) {
    console.error('Error requesting AI analysis:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}