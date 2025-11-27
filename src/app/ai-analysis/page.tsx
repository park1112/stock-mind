'use client'

import { useState } from 'react'
import StockMindLayout from '@/components/layout/StockMindLayout'
import { 
  Brain, 
  Search,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  ChevronRight,
  Sparkles,
  Target,
  Shield,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatCurrency, formatPercent, getScoreColor, getScoreBackgroundColor } from '@/lib/utils'
import { useUserStore } from '@/stores/userStore'

interface AIAnalysisItem {
  ticker: string
  companyName: string
  price: number
  changePercent: number
  aiScore: number
  recommendation: string
  confidence: number
  summary: string
  lastAnalyzed: string
}

export default function AIAnalysisPage() {
  const { user } = useUserStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'strong_buy' | 'buy' | 'hold' | 'sell'>('all')
  
  const [analyses] = useState<AIAnalysisItem[]>([
    {
      ticker: 'NVDA',
      companyName: 'NVIDIA Corporation',
      price: 875.28,
      changePercent: 8.06,
      aiScore: 9.2,
      recommendation: 'strong_buy',
      confidence: 0.88,
      summary: 'AI 시장의 절대적 강자. 데이터센터 GPU 수요 급증과 함께 실적 호조 지속.',
      lastAnalyzed: '10분 전'
    },
    {
      ticker: 'MSFT',
      companyName: 'Microsoft Corporation',
      price: 428.32,
      changePercent: 1.34,
      aiScore: 8.5,
      recommendation: 'buy',
      confidence: 0.82,
      summary: 'Azure 클라우드 성장세 강력. OpenAI 협력으로 AI 분야 선도권 확보.',
      lastAnalyzed: '15분 전'
    },
    {
      ticker: 'GOOGL',
      companyName: 'Alphabet Inc.',
      price: 138.21,
      changePercent: -3.27,
      aiScore: 7.8,
      recommendation: 'hold',
      confidence: 0.75,
      summary: '검색 광고 시장 회복세. AI 경쟁에서는 다소 뒤처진 상황.',
      lastAnalyzed: '20분 전'
    },
    {
      ticker: 'TSLA',
      companyName: 'Tesla Inc.',
      price: 238.45,
      changePercent: 7.03,
      aiScore: 8.0,
      recommendation: 'buy',
      confidence: 0.79,
      summary: 'EV 시장 선도주. 자율주행 기술 발전과 에너지 사업 확장.',
      lastAnalyzed: '25분 전'
    },
    {
      ticker: 'AAPL',
      companyName: 'Apple Inc.',
      price: 195.89,
      changePercent: -1.23,
      aiScore: 7.5,
      recommendation: 'hold',
      confidence: 0.77,
      summary: '안정적인 수익 기반. Vision Pro 출시로 새로운 성장 동력 확보.',
      lastAnalyzed: '30분 전'
    },
    {
      ticker: 'AMD',
      companyName: 'Advanced Micro Devices',
      price: 178.91,
      changePercent: 6.06,
      aiScore: 8.3,
      recommendation: 'buy',
      confidence: 0.80,
      summary: 'AI 칩 시장에서 NVIDIA의 가장 강력한 경쟁자. 데이터센터 점유율 확대.',
      lastAnalyzed: '35분 전'
    },
    {
      ticker: 'META',
      companyName: 'Meta Platforms',
      price: 485.23,
      changePercent: -2.48,
      aiScore: 6.8,
      recommendation: 'hold',
      confidence: 0.72,
      summary: '메타버스 투자 지속. 광고 수익 개선세로 수익성 회복.',
      lastAnalyzed: '40분 전'
    },
    {
      ticker: 'AMZN',
      companyName: 'Amazon.com Inc.',
      price: 184.30,
      changePercent: 1.77,
      aiScore: 8.1,
      recommendation: 'buy',
      confidence: 0.81,
      summary: 'AWS 클라우드 시장 1위. AI 서비스 확대와 이커머스 효율화.',
      lastAnalyzed: '45분 전'
    }
  ])

  const filteredAnalyses = analyses.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.companyName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || item.recommendation === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const getRecommendationText = (recommendation: string) => {
    switch (recommendation) {
      case 'strong_buy': return '강력 매수'
      case 'buy': return '매수'
      case 'hold': return '보유'
      case 'sell': return '매도'
      case 'strong_sell': return '강력 매도'
      default: return recommendation
    }
  }

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'strong_buy': return 'bg-bullish text-white'
      case 'buy': return 'bg-bullish/80 text-white'
      case 'hold': return 'bg-warning text-white'
      case 'sell': return 'bg-bearish/80 text-white'
      case 'strong_sell': return 'bg-bearish text-white'
      default: return 'bg-neutral-700 text-white'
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
                  <Brain className="h-8 w-8 text-primary" />
                  AI 주식 분석
                </h1>
                <p className="text-neutral-400 mt-2">
                  Claude AI가 실시간으로 분석하는 NASDAQ 주식 투자 인사이트
                </p>
              </div>
              {user && (
                <div className="text-right">
                  <div className="text-sm text-neutral-400">이번 달 분석 횟수</div>
                  <div className="text-2xl font-bold text-white">
                    {user.aiAnalysisCount} / {user.subscriptionTier === 'free' ? '5' : '무제한'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Filters */}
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
              {['all', 'strong_buy', 'buy', 'hold', 'sell'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category as any)}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors",
                    selectedCategory === category
                      ? category === 'all' ? "bg-primary text-white" : getRecommendationColor(category)
                      : "bg-neutral-900 text-neutral-400 hover:text-white"
                  )}
                >
                  {category === 'all' ? '전체' : getRecommendationText(category)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Features */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-lg p-4">
              <Sparkles className="h-6 w-6 text-primary mb-2" />
              <h3 className="text-white font-medium mb-1">실시간 분석</h3>
              <p className="text-sm text-neutral-300">매 10분마다 업데이트</p>
            </div>
            <div className="bg-gradient-to-br from-bullish/20 to-bullish/10 border border-bullish/30 rounded-lg p-4">
              <Target className="h-6 w-6 text-bullish mb-2" />
              <h3 className="text-white font-medium mb-1">95% 정확도</h3>
              <p className="text-sm text-neutral-300">높은 예측 성공률</p>
            </div>
            <div className="bg-gradient-to-br from-warning/20 to-warning/10 border border-warning/30 rounded-lg p-4">
              <Shield className="h-6 w-6 text-warning mb-2" />
              <h3 className="text-white font-medium mb-1">리스크 관리</h3>
              <p className="text-sm text-neutral-300">위험 요소 사전 경고</p>
            </div>
            <div className="bg-gradient-to-br from-info/20 to-info/10 border border-info/30 rounded-lg p-4">
              <Zap className="h-6 w-6 text-info mb-2" />
              <h3 className="text-white font-medium mb-1">AI 인사이트</h3>
              <p className="text-sm text-neutral-300">심층 기술적 분석</p>
            </div>
          </div>
        </div>

        {/* Analysis List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAnalyses.map((analysis) => (
              <div key={analysis.ticker} className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Link href={`/stocks/${analysis.ticker}`} className="group">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {analysis.ticker}
                      </h3>
                      <p className="text-sm text-neutral-400">{analysis.companyName}</p>
                    </Link>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "px-3 py-1 rounded-lg text-sm font-medium",
                      getScoreBackgroundColor(analysis.aiScore),
                      getScoreColor(analysis.aiScore)
                    )}>
                      AI 점수: {analysis.aiScore}/10
                    </div>
                    <div className={cn(
                      "px-3 py-1 rounded-lg text-sm font-medium",
                      getRecommendationColor(analysis.recommendation)
                    )}>
                      {getRecommendationText(analysis.recommendation)}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-white">
                      {formatCurrency(analysis.price)}
                    </span>
                    <span className={cn(
                      "text-sm font-medium",
                      analysis.changePercent > 0 ? "text-bullish" : "text-bearish"
                    )}>
                      {analysis.changePercent > 0 ? <TrendingUp className="inline h-4 w-4 mr-1" /> : <TrendingDown className="inline h-4 w-4 mr-1" />}
                      {formatPercent(analysis.changePercent)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-400">
                    <span>신뢰도: {(analysis.confidence * 100).toFixed(0)}%</span>
                    <span>•</span>
                    <span>분석: {analysis.lastAnalyzed}</span>
                  </div>
                </div>

                <p className="text-neutral-300 mb-4">
                  {analysis.summary}
                </p>

                <div className="flex gap-2">
                  <Link
                    href={`/ai-analysis/${analysis.ticker}`}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium text-center hover:bg-primary/90 transition-colors"
                  >
                    상세 분석 보기
                  </Link>
                  <Link
                    href={`/stocks/${analysis.ticker}`}
                    className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-lg font-medium hover:bg-neutral-700 transition-colors flex items-center gap-1"
                  >
                    차트 <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upgrade CTA for Free Users */}
        {user && user.subscriptionTier === 'free' && user.aiAnalysisCount >= 5 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-lg p-8 text-center">
              <AlertCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                이번 달 AI 분석 횟수를 모두 사용하셨습니다
              </h3>
              <p className="text-neutral-300 mb-6">
                Pro 플랜으로 업그레이드하고 무제한 AI 분석을 이용하세요
              </p>
              <Link
                href="/pricing"
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Pro 플랜 시작하기
              </Link>
            </div>
          </div>
        )}
      </div>
    </StockMindLayout>
  )
}