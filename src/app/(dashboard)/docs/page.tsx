'use client'

import { useState } from 'react'
import { 
  BookOpen, TrendingUp, Brain, AlertCircle, 
  BarChart3, Settings, Home, Briefcase, Bell,
  Star, Search, Shield, Globe, Zap, Database,
  DollarSign, LineChart, PieChart, Activity,
  Users, FileText, Monitor, Smartphone,
  ChevronRight, Check, X, Info, HelpCircle,
  Keyboard, Mouse, Download, Upload, RefreshCw
} from 'lucide-react'

interface DocSection {
  id: string
  title: string
  icon: React.ReactNode
  description: string
  features: string[]
  workflow?: { step: string; description: string }[]
  examples?: { title: string; description: string }[]
  tips?: string[]
  shortcuts?: { key: string; description: string }[]
  troubleshooting?: { issue: string; solution: string }[]
}

const docSections: DocSection[] = [
  {
    id: 'dashboard',
    title: '대시보드',
    icon: <Home className="w-5 h-5" />,
    description: 'StockMind의 메인 대시보드에서 실시간 시장 현황과 포트폴리오를 한눈에 확인합니다.',
    features: [
      '실시간 주요 지수 모니터링 (NASDAQ, S&P 500, DOW)',
      'AI 추천 종목 TOP 3 표시',
      '상승/하락 TOP 종목 실시간 업데이트',
      '포트폴리오 수익률 요약',
      '최근 거래 내역 및 알림',
      '시장 뉴스 헤드라인',
      '관심종목 빠른 액세스'
    ],
    workflow: [
      { step: '1', description: '로그인 후 자동으로 대시보드 표시' },
      { step: '2', description: '주요 지수로 시장 전반 상황 파악' },
      { step: '3', description: 'AI 추천 종목 확인 및 분석' },
      { step: '4', description: '포트폴리오 수익률 점검' },
      { step: '5', description: '알림 확인 및 대응' }
    ],
    tips: [
      '대시보드 데이터는 실시간으로 자동 업데이트됩니다',
      '카드를 클릭하면 상세 페이지로 이동합니다',
      '중요 지표는 상단에 고정할 수 있습니다',
      'WebSocket 연결로 실시간 가격을 확인할 수 있습니다'
    ],
    shortcuts: [
      { key: 'Ctrl + H', description: '홈으로 이동' },
      { key: 'R', description: '데이터 새로고침' },
      { key: 'F', description: '전체화면 전환' },
      { key: '/', description: '빠른 종목 검색' }
    ]
  },
  {
    id: 'market',
    title: '시장 현황',
    icon: <TrendingUp className="w-5 h-5" />,
    description: '실시간 시장 데이터와 주요 종목의 움직임을 모니터링합니다.',
    features: [
      '실시간 주요 지수 차트',
      '섹터별 퍼포먼스 히트맵',
      '거래량 상위 종목',
      '52주 신고가/신저가 종목',
      '시가총액 순위',
      '변동성 지수(VIX) 모니터링',
      '글로벌 시장 현황',
      '암호화폐 연동 (선택사항)'
    ],
    workflow: [
      { step: '1', description: '시장 메뉴 선택' },
      { step: '2', description: '관심 섹터 필터링' },
      { step: '3', description: '상승/하락 종목 분석' },
      { step: '4', description: '거래량 이상 징후 확인' },
      { step: '5', description: '투자 기회 포착' }
    ],
    examples: [
      { title: '섹터 로테이션 파악', description: '기술주 → 에너지 섹터로 자금 이동 감지 → 포트폴리오 조정' },
      { title: '거래량 급증 종목', description: 'NVDA 거래량 200% 증가 → 뉴스 확인 → AI 분석 요청' },
      { title: '신고가 돌파', description: 'AAPL 52주 신고가 → 기술적 분석 → 추가 매수 검토' }
    ],
    tips: [
      '섹터 히트맵으로 자금 흐름을 파악하세요',
      '거래량 이상 징후는 주가 변동의 전조일 수 있습니다',
      'VIX 지수로 시장 변동성을 예측하세요',
      '프리마켓/애프터마켓 데이터도 확인 가능합니다'
    ]
  },
  {
    id: 'ai-analysis',
    title: 'AI 분석',
    icon: <Brain className="w-5 h-5" />,
    description: 'Claude AI가 제공하는 심층 주식 분석과 투자 인사이트를 확인합니다.',
    features: [
      'AI 투자 점수 (1-10점)',
      '매수/매도 추천 신호',
      '기술적 분석 (차트 패턴, 지표)',
      '기본적 분석 (재무제표, 밸류에이션)',
      '리스크 평가 및 관리',
      '투자 기회 및 위험 요소 분석',
      '업종 비교 분석',
      '목표 주가 및 손절가 제시',
      '뉴스 감정 분석',
      '소셜 미디어 센티먼트'
    ],
    workflow: [
      { step: '1', description: '종목 검색 또는 선택' },
      { step: '2', description: 'AI 분석 요청' },
      { step: '3', description: 'AI 점수 및 추천 확인' },
      { step: '4', description: '상세 분석 리포트 검토' },
      { step: '5', description: '투자 결정 및 실행' }
    ],
    examples: [
      { title: 'NVDA 분석', description: 'AI 점수 9.2/10 → 강력 매수 → GPU 시장 성장 → 목표가 $1000' },
      { title: 'TSLA 리스크 평가', description: 'AI 점수 7.5/10 → 보유 → 경쟁 심화 리스크 → 변동성 주의' },
      { title: '소형주 발굴', description: 'AI 스크리닝 → 성장 가능성 높은 종목 → 상세 분석 → 분산 투자' }
    ],
    tips: [
      'AI 분석은 하루 5회 무료 제공됩니다 (Pro는 무제한)',
      'AI 점수는 여러 요소를 종합한 결과입니다',
      '리스크 평가를 반드시 확인하세요',
      'AI 추천과 함께 본인의 판단도 중요합니다'
    ],
    shortcuts: [
      { key: 'Ctrl + A', description: 'AI 분석 페이지' },
      { key: 'Space', description: '빠른 AI 분석' },
      { key: 'S', description: 'AI 스크리닝' }
    ]
  },
  {
    id: 'portfolio',
    title: '포트폴리오',
    icon: <Briefcase className="w-5 h-5" />,
    description: '보유 종목을 관리하고 포트폴리오 성과를 추적합니다.',
    features: [
      '보유 종목 실시간 가격',
      '개별/전체 수익률 계산',
      '자산 배분 차트 (섹터별, 종목별)',
      '매매 내역 기록',
      '배당금 추적',
      '세금 계산 도우미',
      '리밸런싱 제안',
      '성과 비교 (S&P 500 대비)',
      '리스크 분석 (베타, 샤프 비율)',
      '포트폴리오 백테스팅'
    ],
    workflow: [
      { step: '1', description: '종목 매수 기록' },
      { step: '2', description: '수량 및 매수가 입력' },
      { step: '3', description: '실시간 수익률 확인' },
      { step: '4', description: '매도 시 기록 업데이트' },
      { step: '5', description: '성과 분석 및 리뷰' }
    ],
    examples: [
      { title: '종목 추가', description: 'AAPL 10주 @ $195 → 포트폴리오 추가 → 실시간 추적 시작' },
      { title: '리밸런싱', description: '기술주 비중 70% → AI 제안: 30% 축소 → 헬스케어/금융 분산' },
      { title: '손절 실행', description: 'META -15% 손실 → 손절가 도달 → 매도 기록 → 세금 계산' },
      { title: '배당 재투자', description: 'KO 배당금 수령 → 자동 재투자 설정 → 복리 효과 추적' }
    ],
    tips: [
      '정기적으로 포트폴리오를 리뷰하세요',
      '섹터 분산으로 리스크를 관리하세요',
      '세금 최적화 전략을 활용하세요',
      '벤치마크와 성과를 비교하세요'
    ]
  },
  {
    id: 'watchlist',
    title: '관심종목',
    icon: <Star className="w-5 h-5" />,
    description: '관심있는 종목을 등록하고 실시간으로 모니터링합니다.',
    features: [
      '관심종목 그룹 관리',
      '실시간 가격 알림',
      '목표가/손절가 설정',
      '종목 메모 기능',
      '비교 분석 도구',
      '관심종목 AI 분석',
      '뉴스 알림 설정',
      '기술적 지표 모니터링',
      '커스텀 알림 조건'
    ],
    workflow: [
      { step: '1', description: '종목 검색' },
      { step: '2', description: '관심종목 추가 (★ 클릭)' },
      { step: '3', description: '알림 조건 설정' },
      { step: '4', description: '그룹 분류 (선택사항)' },
      { step: '5', description: '정기적 모니터링' }
    ],
    examples: [
      { title: '그룹 생성', description: 'AI 관련주 그룹 → NVDA, MSFT, GOOGL 추가 → 섹터 동향 파악' },
      { title: '가격 알림', description: 'TSLA $220 이하 알림 → 매수 기회 포착 → 즉시 실행' },
      { title: '비교 분석', description: 'AAPL vs MSFT → 수익률, PE, 성장률 비교 → 투자 결정' }
    ],
    tips: [
      '최대 100개 종목을 관심종목에 추가할 수 있습니다',
      '그룹별로 관리하면 효율적입니다',
      '알림은 이메일과 푸시로 받을 수 있습니다',
      '정기적으로 관심종목을 정리하세요'
    ]
  },
  {
    id: 'alerts',
    title: '알림 설정',
    icon: <Bell className="w-5 h-5" />,
    description: '다양한 조건의 알림을 설정하고 관리합니다.',
    features: [
      '가격 알림 (상한/하한)',
      '변동률 알림 (일간/주간)',
      '거래량 이상 알림',
      'AI 신호 알림',
      '뉴스 알림',
      '수익률 알림',
      '지표 알림 (RSI, MACD 등)',
      '포트폴리오 알림',
      '시장 이벤트 알림',
      '커스텀 조건 설정'
    ],
    workflow: [
      { step: '1', description: '알림 유형 선택' },
      { step: '2', description: '종목 및 조건 설정' },
      { step: '3', description: '알림 방법 선택 (이메일/푸시)' },
      { step: '4', description: '활성화/테스트' },
      { step: '5', description: '알림 수신 및 대응' }
    ],
    examples: [
      { title: '목표가 도달', description: 'NVDA $900 도달 → 알림 수신 → 일부 익절 실행' },
      { title: 'RSI 과매도', description: 'AAPL RSI 30 이하 → 알림 → 매수 검토' },
      { title: 'AI 매수 신호', description: 'AMD AI 점수 9.0 → 강력 매수 알림 → 분석 확인' },
      { title: '급등/급락', description: 'TSLA +10% 급등 → 뉴스 확인 → 추가 대응' }
    ],
    tips: [
      '중요도에 따라 알림을 구분하세요',
      '너무 많은 알림은 오히려 놓칠 수 있습니다',
      'AI 신호 알림을 활용하면 기회를 놓치지 않습니다',
      '알림 히스토리를 정기적으로 검토하세요'
    ],
    troubleshooting: [
      { issue: '알림이 오지 않음', solution: '알림 권한 설정을 확인하고, 이메일 스팸함을 확인하세요' },
      { issue: '너무 많은 알림', solution: '알림 조건을 조정하거나 중요도를 설정하세요' },
      { issue: '지연된 알림', solution: '네트워크 연결을 확인하고, 실시간 데이터 구독을 확인하세요' }
    ]
  },
  {
    id: 'charts',
    title: '차트 분석',
    icon: <LineChart className="w-5 h-5" />,
    description: '고급 차트 도구로 기술적 분석을 수행합니다.',
    features: [
      '캔들스틱/라인 차트',
      '실시간 차트 업데이트',
      '50+ 기술적 지표',
      '차트 패턴 인식',
      '그리기 도구',
      '다중 시간대 분석',
      '차트 비교 기능',
      '백테스팅 도구',
      '차트 템플릿 저장',
      '차트 공유 기능'
    ],
    workflow: [
      { step: '1', description: '종목 선택' },
      { step: '2', description: '차트 유형 선택' },
      { step: '3', description: '시간대 설정 (1분~월간)' },
      { step: '4', description: '지표 추가' },
      { step: '5', description: '분석 및 매매 결정' }
    ],
    examples: [
      { title: '골든크로스', description: '50일 이평 > 200일 이평 → 상승 신호 → 매수 진입' },
      { title: '헤드앤숄더', description: '패턴 형성 확인 → 하락 전환 예상 → 매도/숏 포지션' },
      { title: '다이버전스', description: 'RSI 상승 + 가격 하락 → 반등 신호 → 매수 준비' }
    ],
    tips: [
      '여러 지표를 조합하여 신뢰도를 높이세요',
      '차트 템플릿을 저장하여 재사용하세요',
      '백테스팅으로 전략을 검증하세요',
      '시간대별로 다른 관점을 가지세요'
    ],
    shortcuts: [
      { key: 'C', description: '크로스헤어 도구' },
      { key: 'L', description: '라인 그리기' },
      { key: 'I', description: '지표 추가' },
      { key: 'Ctrl + Z', description: '실행 취소' }
    ]
  },
  {
    id: 'settings',
    title: '설정',
    icon: <Settings className="w-5 h-5" />,
    description: '계정 설정과 시스템 환경을 관리합니다.',
    features: [
      '프로필 관리',
      '알림 설정',
      '테마 설정 (다크/라이트)',
      '언어 설정',
      '구독 관리',
      '보안 설정 (2FA)',
      'API 연동',
      '데이터 내보내기',
      '개인정보 설정',
      '거래 계좌 연동'
    ],
    workflow: [
      { step: '1', description: '설정 메뉴 접근' },
      { step: '2', description: '카테고리 선택' },
      { step: '3', description: '옵션 변경' },
      { step: '4', description: '저장 및 적용' },
      { step: '5', description: '변경사항 확인' }
    ],
    tips: [
      '2단계 인증을 활성화하여 보안을 강화하세요',
      '다크 모드는 눈의 피로를 줄여줍니다',
      '정기적으로 데이터를 백업하세요',
      'API 키는 안전하게 관리하세요'
    ]
  }
]

const tradingTips = [
  {
    title: '리스크 관리',
    icon: <Shield className="w-5 h-5 text-warning" />,
    tips: [
      '투자금의 2% 이상을 한 종목에 투자하지 마세요',
      '손절선을 반드시 설정하고 지키세요',
      '감정적인 매매를 피하세요',
      '분산 투자로 리스크를 줄이세요'
    ]
  },
  {
    title: '매매 전략',
    icon: <TrendingUp className="w-5 h-5 text-bullish" />,
    tips: [
      '매수 전 명확한 근거를 가지세요',
      '시장 전체 흐름을 먼저 파악하세요',
      'AI 분석과 기술적 분석을 병행하세요',
      '뉴스에 과도하게 반응하지 마세요'
    ]
  },
  {
    title: '플랫폼 활용',
    icon: <Zap className="w-5 h-5 text-primary" />,
    tips: [
      'AI 분석 기능을 적극 활용하세요',
      '알림 설정으로 기회를 놓치지 마세요',
      '포트폴리오를 정기적으로 리뷰하세요',
      '차트 패턴을 학습하고 적용하세요'
    ]
  }
]

export default function DocsPage() {
  const [selectedSection, setSelectedSection] = useState<string>('dashboard')
  const [activeTab, setActiveTab] = useState<'features' | 'workflow' | 'examples' | 'tips' | 'shortcuts' | 'troubleshooting'>('features')
  
  const currentSection = docSections.find(s => s.id === selectedSection) || docSections[0]

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            StockMind 사용 가이드
          </h1>
          <p className="text-neutral-400">
            AI 기반 주식 분석 플랫폼의 모든 기능을 마스터하세요
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 sticky top-4">
              <h2 className="text-lg font-semibold text-white mb-4">목차</h2>
              <nav className="space-y-1">
                {docSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      selectedSection === section.id
                        ? 'bg-primary/20 text-primary'
                        : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                    }`}
                  >
                    {section.icon}
                    <span className="text-sm font-medium">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Section Header */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  {currentSection.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{currentSection.title}</h2>
                  <p className="text-neutral-400 mt-1">{currentSection.description}</p>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="border-b border-neutral-800 mb-6">
                <nav className="flex gap-6">
                  {['features', 'workflow', 'examples', 'tips', 'shortcuts', 'troubleshooting'].map((tab) => {
                    const tabKey = tab as typeof activeTab
                    const hasContent = currentSection[tabKey] && currentSection[tabKey]!.length > 0
                    
                    if (!hasContent && tab !== 'features') return null
                    
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tabKey)}
                        className={`py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                          activeTab === tab
                            ? 'border-primary text-primary'
                            : 'border-transparent text-neutral-400 hover:text-white'
                        }`}
                      >
                        {tab === 'features' && '주요 기능'}
                        {tab === 'workflow' && '사용 순서'}
                        {tab === 'examples' && '활용 예시'}
                        {tab === 'tips' && '팁'}
                        {tab === 'shortcuts' && '단축키'}
                        {tab === 'troubleshooting' && '문제 해결'}
                      </button>
                    )
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div>
                {activeTab === 'features' && (
                  <div className="space-y-3">
                    {currentSection.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-bullish mt-0.5 flex-shrink-0" />
                        <span className="text-neutral-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'workflow' && currentSection.workflow && (
                  <div className="space-y-4">
                    {currentSection.workflow.map((step, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          <span className="text-primary text-sm font-medium">{step.step}</span>
                        </div>
                        <div className="pt-1">
                          <p className="text-neutral-300">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'examples' && currentSection.examples && (
                  <div className="space-y-4">
                    {currentSection.examples.map((example, idx) => (
                      <div key={idx} className="bg-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium text-white mb-2">{example.title}</h4>
                        <p className="text-neutral-400 text-sm">{example.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'tips' && currentSection.tips && (
                  <div className="space-y-3">
                    {currentSection.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-neutral-300">{tip}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'shortcuts' && currentSection.shortcuts && (
                  <div className="space-y-3">
                    {currentSection.shortcuts.map((shortcut, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2">
                        <kbd className="px-3 py-1 bg-neutral-800 rounded text-white font-mono text-sm">
                          {shortcut.key}
                        </kbd>
                        <span className="text-neutral-400">{shortcut.description}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'troubleshooting' && currentSection.troubleshooting && (
                  <div className="space-y-4">
                    {currentSection.troubleshooting.map((item, idx) => (
                      <div key={idx} className="bg-neutral-800 rounded-lg p-4">
                        <div className="flex items-start gap-3 mb-2">
                          <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
                          <h4 className="font-medium text-white">{item.issue}</h4>
                        </div>
                        <p className="text-neutral-400 text-sm ml-8">{item.solution}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Tips Section */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-6">💡 투자 팁</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tradingTips.map((category, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-2 mb-3">
                      {category.icon}
                      <h4 className="font-medium text-white">{category.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {category.tips.map((tip, tipIdx) => (
                        <li key={tipIdx} className="text-neutral-400 text-sm">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* System Features */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-6">🚀 시스템 특징</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">반응형 디자인</h4>
                    <p className="text-neutral-400 text-sm">
                      모바일, 태블릿, 데스크톱 모든 기기에서 최적화된 경험
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">실시간 데이터</h4>
                    <p className="text-neutral-400 text-sm">
                      WebSocket으로 밀리초 단위 실시간 가격 업데이트
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">보안</h4>
                    <p className="text-neutral-400 text-sm">
                      2단계 인증과 암호화된 데이터 전송
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">AI 분석</h4>
                    <p className="text-neutral-400 text-sm">
                      Claude AI 기반의 정확한 투자 인사이트
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">도움이 필요하신가요?</h3>
                  <p className="text-neutral-300">
                    문제가 해결되지 않으면 고객 지원팀에 문의하세요
                  </p>
                </div>
                <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  지원 요청
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}