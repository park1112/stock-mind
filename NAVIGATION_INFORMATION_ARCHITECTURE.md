# 🧭 StockMind - 내비게이션 및 정보 아키텍처

## 🗂️ 정보 아키텍처 계층 구조

### Level 0: 루트
```
StockMind (/)
```

### Level 1: 주요 섹션
```
├── 홈/대시보드 (/)
├── 시장 (/market)
├── 종목 (/stocks)
├── 포트폴리오 (/portfolio)
├── AI 분석 (/ai-analysis)
├── 알림 (/alerts)
├── 인사이트 (/insights)
└── 설정 (/settings)
```

### Level 2: 서브 섹션
```
시장 (/market)
├── 실시간 시황 (/market/live)
├── 섹터별 현황 (/market/sectors)
├── 인덱스 추적 (/market/indices)
└── 히트맵 (/market/heatmap)

종목 (/stocks)
├── 종목 검색 (/stocks/search)
├── 종목 상세 (/stocks/[ticker])
├── AI 분석 (/stocks/[ticker]/analysis)
└── 비교 분석 (/stocks/compare)

포트폴리오 (/portfolio)
├── 나의 포트폴리오 (/portfolio/my)
├── 관심 종목 (/portfolio/watchlist)
├── 거래 내역 (/portfolio/transactions)
└── 수익률 분석 (/portfolio/performance)

AI 분석 (/ai-analysis)
├── 실시간 분석 (/ai-analysis/live)
├── 분석 이력 (/ai-analysis/history)
├── 분석 비교 (/ai-analysis/compare)
└── 리포트 생성 (/ai-analysis/reports)

알림 (/alerts)
├── 가격 알림 (/alerts/price)
├── AI 신호 (/alerts/ai-signals)
├── 뉴스 알림 (/alerts/news)
└── 알림 설정 (/alerts/settings)

인사이트 (/insights)
├── 시장 동향 (/insights/trends)
├── 투자 전략 (/insights/strategies)
├── 리서치 리포트 (/insights/research)
└── 교육 자료 (/insights/education)

설정 (/settings)
├── 프로필 관리 (/settings/profile)
├── 구독 관리 (/settings/subscription)
├── 알림 설정 (/settings/notifications)
└── 테마 설정 (/settings/theme)
```

### Level 3: 상세 페이지
```
종목 상세 (/stocks/[ticker])
├── 개요 (/stocks/[ticker]/overview)
├── 차트 (/stocks/[ticker]/chart)
├── 재무 (/stocks/[ticker]/financials)
├── 분석 (/stocks/[ticker]/analysis)
├── 뉴스 (/stocks/[ticker]/news)
└── 공시 (/stocks/[ticker]/filings)
```

## 🎨 내비게이션 시스템 설계

### 1. Primary Navigation (주 내비게이션)

#### Desktop - Sidebar Navigation
```
┌──────────────┐
│   StockMind  │
├──────────────┤
│ 🏠 홈        │
│ 📈 시장      │
│ 🔍 종목      │
│ 💼 포트폴리오│
│ 🤖 AI 분석  │
│ 🔔 알림      │
│ 💡 인사이트  │
│ ⚙️ 설정     │
├──────────────┤
│ 👤 프로필    │
│ 🌙 다크모드  │
│ ❓ 도움말    │
└──────────────┘
```

#### Mobile - Bottom Tab Navigation
```
┌─────────────────────────────┐
│         메인 콘텐츠         │
├─────────────────────────────┤
│  홈 | 시장 | 검색 | 포트폴리오 | 더보기  │
└─────────────────────────────┘
```

### 2. Secondary Navigation (보조 내비게이션)

#### Breadcrumb Navigation
```
홈 > 종목 > AAPL > AI 분석
```

#### Tab Navigation (페이지 내)
```
[ 개요 | 차트 | 재무 | 분석 | 뉴스 | 공시 ]
```

#### Contextual Navigation
```
관련 종목: MSFT | GOOGL | META | NVDA
이전 분석 | 다음 분석
```

### 3. Utility Navigation (유틸리티 내비게이션)

#### Header Utilities
```
🔍 검색 | 🔔 알림(3) | 👤 사용자 | ⚙️ 설정
```

#### Quick Actions
```
+ 종목 추가 | ⚡ 빠른 분석 | 📊 리포트
```

## 🔍 검색 시스템

### 글로벌 검색
```typescript
interface GlobalSearch {
  types: ['stocks', 'news', 'insights', 'help'];
  filters: {
    type?: SearchType;
    date?: DateRange;
    sector?: Sector;
  };
  suggestions: {
    recent: SearchItem[];
    trending: SearchItem[];
    recommended: SearchItem[];
  };
}
```

### 검색 결과 구조
```
검색: "Apple"

종목 (3)
├── AAPL - Apple Inc.
├── APLE - Apple Hospitality REIT
└── APLT - Applied Therapeutics

뉴스 (125)
├── Apple, 신제품 발표...
├── Apple 실적 전망...
└── 더보기...

인사이트 (8)
├── Apple 투자 전략
├── Tech 섹터 분석: Apple
└── 더보기...
```

### 스마트 검색 기능
- **자동완성**: 2글자 이상 입력 시
- **오타 교정**: "Appl" → "Apple" 제안
- **동의어 처리**: "애플" → "Apple"
- **복합 검색**: "Apple 실적" 지원

## 📍 내비게이션 상태 관리

### URL 구조 설계
```
기본 패턴: /[section]/[subsection]/[id]/[action]

예시:
- /stocks/AAPL/analysis
- /portfolio/my/performance?period=1y
- /market/sectors/technology
- /ai-analysis/history/2024-01-10
```

### 라우팅 파라미터
```typescript
interface RouteParams {
  // Path Parameters
  ticker?: string;      // /stocks/[ticker]
  id?: string;         // /analysis/[id]
  
  // Query Parameters
  period?: '1d' | '1w' | '1m' | '3m' | '6m' | '1y' | 'all';
  sort?: 'date' | 'name' | 'price' | 'change';
  filter?: string[];
  page?: number;
  limit?: number;
}
```

### 딥링크 지원
```
stockmind://stocks/AAPL
stockmind://portfolio/watchlist
stockmind://ai-analysis/new?ticker=MSFT
```

## 🎯 내비게이션 패턴

### 1. Hub and Spoke
```
대시보드 (Hub)
    ├→ 시장 (Spoke)
    ├→ 종목 (Spoke)
    ├→ 포트폴리오 (Spoke)
    └→ AI 분석 (Spoke)
```

### 2. Sequential Navigation
```
종목 검색 → 종목 선택 → 상세 정보 → AI 분석 → 포트폴리오 추가
```

### 3. Hierarchical Navigation
```
시장
├── 실시간 시황
│   ├── 지수
│   ├── 섹터
│   └── 개별 종목
├── 섹터별 현황
│   ├── Technology
│   ├── Healthcare
│   └── Finance
└── 히트맵
    ├── S&P 500
    └── NASDAQ 100
```

### 4. Faceted Navigation
```
종목 필터:
□ 섹터
  ☑ Technology
  ☐ Healthcare
  ☑ Finance
□ 시가총액
  ☑ Large Cap
  ☐ Mid Cap
  ☐ Small Cap
□ 배당
  ☐ 고배당 (>3%)
  ☑ 배당 성장
```

## 🚦 내비게이션 접근성

### 키보드 내비게이션
```
Tab: 다음 요소로 이동
Shift + Tab: 이전 요소로 이동
Enter/Space: 선택/실행
Esc: 닫기/취소
Arrow Keys: 메뉴 항목 이동
```

### 단축키 시스템
```
전역 단축키:
- Cmd/Ctrl + K: 빠른 검색
- Cmd/Ctrl + /: 단축키 도움말
- G then H: 홈으로 이동
- G then S: 종목 검색
- G then P: 포트폴리오
- G then A: AI 분석
```

### ARIA 레이블
```html
<nav aria-label="주 내비게이션">
  <ul role="menubar">
    <li role="none">
      <a role="menuitem" 
         aria-current="page"
         aria-label="홈 대시보드">
        홈
      </a>
    </li>
  </ul>
</nav>
```

## 📊 내비게이션 분석 지표

### 추적 메트릭
1. **클릭 깊이**: 목표 도달까지 클릭 수
2. **이탈률**: 페이지별 이탈 비율
3. **경로 분석**: 사용자 이동 경로
4. **검색 사용률**: 내비게이션 vs 검색
5. **메뉴 사용 빈도**: 각 메뉴 항목 클릭률

### 히트맵 분석
```
홈 (35%) ████████████████████
시장 (20%) ████████████
종목 (25%) ████████████████
포트폴리오 (15%) █████████
AI 분석 (5%) ███
```

## 🔄 내비게이션 상태 동기화

### 크로스 디바이스 동기화
```typescript
interface NavigationState {
  currentPath: string;
  history: string[];
  bookmarks: string[];
  preferences: {
    sidebarCollapsed: boolean;
    defaultView: ViewType;
    recentSearches: string[];
  };
}

// 상태 저장
saveNavigationState(state: NavigationState): void;

// 상태 복원
restoreNavigationState(): NavigationState;
```

### 브라우저 히스토리 관리
```javascript
// 상태 푸시
history.pushState(
  { ticker: 'AAPL', view: 'analysis' },
  'AAPL Analysis',
  '/stocks/AAPL/analysis'
);

// 뒤로가기 처리
window.addEventListener('popstate', (event) => {
  restoreView(event.state);
});
```

## 🎨 반응형 내비게이션 전략

### Breakpoint별 전환
```scss
// Mobile (< 768px)
.nav-mobile {
  position: fixed;
  bottom: 0;
  display: flex;
}

// Tablet (768px - 1024px)
.nav-tablet {
  position: fixed;
  left: -200px; // 숨김
  transition: left 0.3s;
  
  &.open {
    left: 0;
  }
}

// Desktop (> 1024px)
.nav-desktop {
  position: fixed;
  left: 0;
  width: 240px;
}
```

### Progressive Disclosure
```
모바일:
더보기 메뉴
├── AI 분석
├── 알림
├── 인사이트
└── 설정

데스크톱:
모든 메뉴 항목 표시
```

## 🔐 내비게이션 권한 관리

### 역할별 메뉴 표시
```typescript
interface MenuPermissions {
  public: ['home', 'market', 'stocks', 'insights'];
  free: [...public, 'portfolio', 'limited-ai'];
  pro: [...free, 'full-ai', 'alerts', 'advanced-charts'];
  enterprise: [...pro, 'api', 'team', 'custom-reports'];
}

function getVisibleMenuItems(userRole: UserRole): MenuItem[] {
  return menuItems.filter(item => 
    permissions[userRole].includes(item.id)
  );
}
```

### 조건부 렌더링
```jsx
{user.subscription === 'pro' && (
  <MenuItem icon={<AIIcon />} href="/ai-analysis">
    AI 분석 (Pro)
  </MenuItem>
)}
```

## 📱 모바일 특화 내비게이션

### 제스처 기반 내비게이션
```
스와이프 오른쪽: 이전 페이지
스와이프 왼쪽: 다음 페이지
스와이프 아래: 새로고침
길게 누르기: 컨텍스트 메뉴
```

### 플로팅 액션 버튼
```
주요 액션:
- 종목 검색
- AI 분석
- 포트폴리오 추가
```

### 바텀 시트 내비게이션
```
상세 옵션 표시:
- 필터
- 정렬
- 설정
- 공유
```

## 🌍 다국어 내비게이션

### 언어별 URL 구조
```
한국어: /ko/stocks/AAPL
영어: /en/stocks/AAPL
일본어: /ja/stocks/AAPL
```

### 번역 관리
```typescript
interface NavigationTranslations {
  ko: {
    home: '홈',
    market: '시장',
    stocks: '종목',
    portfolio: '포트폴리오'
  },
  en: {
    home: 'Home',
    market: 'Market',
    stocks: 'Stocks',
    portfolio: 'Portfolio'
  }
}
```

## 🔧 내비게이션 설정

### 사용자 커스터마이징
```
설정 가능 항목:
- 메뉴 순서 변경
- 즐겨찾기 메뉴
- 메뉴 아이콘 표시/숨김
- 사이드바 너비
- 자동 접기
```

### 기본값 설정
```typescript
const defaultNavigationSettings = {
  sidebarWidth: 240,
  sidebarCollapsed: false,
  showIcons: true,
  showLabels: true,
  autoCollapse: false,
  mobileBottomNav: true
};
```