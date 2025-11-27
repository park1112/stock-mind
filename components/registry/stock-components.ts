import { ComponentEntry } from './ComponentRegistry'
import { lazy } from 'react'

// StockMind 전용 컴포넌트 정의
export const stockComponents: ComponentEntry[] = [
  // Chart Components
  {
    metadata: {
      name: 'StockPriceChart',
      category: 'chart',
      version: '1.0.0',
      description: '주식 차트 컴포넌트 (캔들스틱, 라인 차트)',
      tags: ['chart', 'stock', 'candlestick', 'trading'],
    },
    component: lazy(() => import('@/components/stock/charts/StockPriceChart')),
    path: '@/components/stock/charts/StockPriceChart',
    isLazy: true,
  },
  // 추가 컴포넌트는 실제 구현 후 등록
  /*
  {
    metadata: {
      name: 'VolumeChart',
      category: 'chart',
      version: '1.0.0',
      description: '거래량 차트 컴포넌트',
      tags: ['chart', 'volume', 'trading'],
    },
    component: lazy(() => import('@/components/stock/charts/VolumeChart')),
    path: '@/components/stock/charts/VolumeChart',
    isLazy: true,
  },
  {
    metadata: {
      name: 'MarketHeatmap',
      category: 'chart',
      version: '1.0.0',
      description: '시장 히트맵 컴포넌트',
      tags: ['chart', 'heatmap', 'market', 'visualization'],
    },
    component: lazy(() => import('@/components/stock/charts/MarketHeatmap')),
    path: '@/components/stock/charts/MarketHeatmap',
    isLazy: true,
  },

  // Feature Components
  {
    metadata: {
      name: 'StockCard',
      category: 'feature',
      version: '1.0.0',
      description: '주식 카드 컴포넌트',
      tags: ['stock', 'card', 'price', 'info'],
    },
    component: lazy(() => import('@/components/stock/cards/StockCard')),
    path: '@/components/stock/cards/StockCard',
    isLazy: true,
  },
  {
    metadata: {
      name: 'AIAnalysisCard',
      category: 'feature',
      version: '1.0.0',
      description: 'AI 분석 결과 카드',
      tags: ['ai', 'analysis', 'card', 'insights'],
    },
    component: lazy(() => import('@/components/stock/cards/AIAnalysisCard')),
    path: '@/components/stock/cards/AIAnalysisCard',
    isLazy: true,
  },
  {
    metadata: {
      name: 'WatchlistWidget',
      category: 'feature',
      version: '1.0.0',
      description: '관심종목 위젯',
      tags: ['watchlist', 'widget', 'stocks'],
    },
    component: lazy(() => import('@/components/stock/widgets/WatchlistWidget')),
    path: '@/components/stock/widgets/WatchlistWidget',
    isLazy: true,
  },
  {
    metadata: {
      name: 'PortfolioSummary',
      category: 'feature',
      version: '1.0.0',
      description: '포트폴리오 요약 위젯',
      tags: ['portfolio', 'summary', 'widget'],
    },
    component: lazy(() => import('@/components/stock/widgets/PortfolioSummary')),
    path: '@/components/stock/widgets/PortfolioSummary',
    isLazy: true,
  },
  {
    metadata: {
      name: 'MarketIndices',
      category: 'feature',
      version: '1.0.0',
      description: '주요 지수 표시 컴포넌트',
      tags: ['market', 'indices', 'nasdaq', 'sp500'],
    },
    component: lazy(() => import('@/components/stock/widgets/MarketIndices')),
    path: '@/components/stock/widgets/MarketIndices',
    isLazy: true,
  },
  {
    metadata: {
      name: 'TopMovers',
      category: 'feature',
      version: '1.0.0',
      description: '상승/하락 TOP 종목',
      tags: ['top', 'gainers', 'losers', 'movers'],
    },
    component: lazy(() => import('@/components/stock/widgets/TopMovers')),
    path: '@/components/stock/widgets/TopMovers',
    isLazy: true,
  },
  {
    metadata: {
      name: 'NewsTimeline',
      category: 'feature',
      version: '1.0.0',
      description: '뉴스 타임라인',
      tags: ['news', 'timeline', 'updates'],
    },
    component: lazy(() => import('@/components/stock/widgets/NewsTimeline')),
    path: '@/components/stock/widgets/NewsTimeline',
    isLazy: true,
  },

  // UI Components
  {
    metadata: {
      name: 'PriceDisplay',
      category: 'ui',
      version: '1.0.0',
      description: '주가 표시 컴포넌트',
      tags: ['price', 'display', 'realtime'],
    },
    component: lazy(() => import('@/components/stock/ui/PriceDisplay')),
    path: '@/components/stock/ui/PriceDisplay',
    isLazy: true,
  },
  {
    metadata: {
      name: 'PercentChange',
      category: 'ui',
      version: '1.0.0',
      description: '등락률 표시 컴포넌트',
      tags: ['percent', 'change', 'indicator'],
    },
    component: lazy(() => import('@/components/stock/ui/PercentChange')),
    path: '@/components/stock/ui/PercentChange',
    isLazy: true,
  },
  {
    metadata: {
      name: 'TrendIndicator',
      category: 'ui',
      version: '1.0.0',
      description: '추세 표시 아이콘',
      tags: ['trend', 'arrow', 'indicator'],
    },
    component: lazy(() => import('@/components/stock/ui/TrendIndicator')),
    path: '@/components/stock/ui/TrendIndicator',
    isLazy: true,
  },
  {
    metadata: {
      name: 'AIScoreBadge',
      category: 'ui',
      version: '1.0.0',
      description: 'AI 점수 배지',
      tags: ['ai', 'score', 'badge', 'rating'],
    },
    component: lazy(() => import('@/components/stock/ui/AIScoreBadge')),
    path: '@/components/stock/ui/AIScoreBadge',
    isLazy: true,
  },
  */
]