# 🧩 StockMind - 컴포넌트 아키텍처 및 설계

## 📦 컴포넌트 계층 구조

### 1. 컴포넌트 분류 체계

```
components/
├── core/                 # 핵심 기반 컴포넌트
├── layout/              # 레이아웃 컴포넌트
├── navigation/          # 내비게이션 컴포넌트
├── data-display/        # 데이터 표시 컴포넌트
├── data-entry/          # 데이터 입력 컴포넌트
├── feedback/            # 피드백 컴포넌트
├── charts/              # 차트 컴포넌트
├── widgets/             # 위젯 컴포넌트
├── ai/                  # AI 관련 컴포넌트
├── stock/               # 주식 특화 컴포넌트
├── portfolio/           # 포트폴리오 컴포넌트
└── shared/              # 공통 유틸리티 컴포넌트
```

## 🎨 Core Components (핵심 기반 컴포넌트)

### Button
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

// 사용 예시
<Button variant="primary" size="md" icon={<PlusIcon />}>
  종목 추가
</Button>
```

### Card
```typescript
interface CardProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  hoverable?: boolean;
  bordered?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}
```

### Modal
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
}
```

### Badge
```typescript
interface BadgeProps {
  variant: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size: 'sm' | 'md' | 'lg';
  dot?: boolean;
  count?: number;
}
```

## 📐 Layout Components (레이아웃 컴포넌트)

### AppLayout
```typescript
interface AppLayoutProps {
  sidebar?: boolean;
  header?: boolean;
  footer?: boolean;
  rightPanel?: boolean;
  mobileBottomNav?: boolean;
  children: ReactNode;
}

// 구조
<AppLayout>
  <Header />
  <Sidebar />
  <MainContent>{children}</MainContent>
  <RightPanel />
  <Footer />
  <MobileBottomNav />
</AppLayout>
```

### Grid
```typescript
interface GridProps {
  cols: { xs?: number; sm?: number; md?: number; lg?: number; xl?: number };
  gap?: number;
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?: 'start' | 'center' | 'end' | 'between' | 'around';
}
```

### Container
```typescript
interface ContainerProps {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean;
  centered?: boolean;
}
```

## 🧭 Navigation Components (내비게이션 컴포넌트)

### MainNavigation
```typescript
interface MainNavigationProps {
  items: NavigationItem[];
  variant: 'sidebar' | 'top' | 'bottom';
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

interface NavigationItem {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  badge?: string | number;
  children?: NavigationItem[];
  permissions?: string[];
}
```

### Breadcrumb
```typescript
interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  maxItems?: number;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
}
```

### Tabs
```typescript
interface TabsProps {
  items: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'line' | 'card' | 'button';
  size?: 'sm' | 'md' | 'lg';
}

interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}
```

## 📊 Data Display Components (데이터 표시 컴포넌트)

### DataTable
```typescript
interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  pagination?: PaginationConfig;
  sorting?: SortingConfig;
  filtering?: FilteringConfig;
  selectable?: boolean;
  expandable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
}

interface Column<T> {
  key: keyof T;
  header: string;
  width?: number;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, row: T) => ReactNode;
}
```

### List
```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  loading?: boolean;
  loadMore?: () => void;
  virtualScroll?: boolean;
  emptyMessage?: string;
}
```

### Stat
```typescript
interface StatProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: ReactNode;
  trend?: number[];
  loading?: boolean;
}
```

### Timeline
```typescript
interface TimelineProps {
  items: TimelineItem[];
  orientation?: 'vertical' | 'horizontal';
}

interface TimelineItem {
  timestamp: Date;
  title: string;
  description?: string;
  icon?: ReactNode;
  color?: string;
}
```

## 📝 Data Entry Components (데이터 입력 컴포넌트)

### Input
```typescript
interface InputProps {
  type?: 'text' | 'number' | 'email' | 'password' | 'search';
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  required?: boolean;
}
```

### Select
```typescript
interface SelectProps<T> {
  options: SelectOption<T>[];
  value?: T;
  onChange?: (value: T) => void;
  placeholder?: string;
  searchable?: boolean;
  multiple?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

interface SelectOption<T> {
  value: T;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}
```

### DatePicker
```typescript
interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  format?: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  showTime?: boolean;
  range?: boolean;
}
```

### Slider
```typescript
interface SliderProps {
  min: number;
  max: number;
  value?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  step?: number;
  marks?: { value: number; label: string }[];
  tooltip?: boolean;
  disabled?: boolean;
}
```

## 💬 Feedback Components (피드백 컴포넌트)

### Alert
```typescript
interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  closable?: boolean;
  action?: ReactNode;
  icon?: ReactNode;
}
```

### Toast
```typescript
interface ToastProps {
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  duration?: number;
  position?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}
```

### Progress
```typescript
interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'linear' | 'circular';
}
```

### Skeleton
```typescript
interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
  animation?: 'pulse' | 'wave' | 'none';
  count?: number;
}
```

## 📈 Chart Components (차트 컴포넌트)

### StockChart
```typescript
interface StockChartProps {
  ticker: string;
  data: CandlestickData[];
  indicators?: Indicator[];
  interval?: '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d' | '1w' | '1M';
  chartType?: 'candlestick' | 'line' | 'area' | 'bar';
  height?: number;
  realtime?: boolean;
  drawing?: boolean;
}

interface CandlestickData {
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface Indicator {
  type: 'MA' | 'EMA' | 'RSI' | 'MACD' | 'BB';
  params?: any;
  visible?: boolean;
}
```

### LineChart
```typescript
interface LineChartProps {
  data: { x: any; y: number }[];
  xAxis?: AxisConfig;
  yAxis?: AxisConfig;
  tooltip?: boolean;
  legend?: boolean;
  animation?: boolean;
  height?: number;
}
```

### Heatmap
```typescript
interface HeatmapProps {
  data: HeatmapData[];
  colorScale?: ColorScale;
  tooltip?: boolean;
  onClick?: (item: HeatmapData) => void;
}

interface HeatmapData {
  x: string;
  y: string;
  value: number;
  meta?: any;
}
```

### PieChart
```typescript
interface PieChartProps {
  data: { label: string; value: number; color?: string }[];
  donut?: boolean;
  legend?: boolean;
  tooltip?: boolean;
  height?: number;
}
```

## 🎯 Widget Components (위젯 컴포넌트)

### MarketOverviewWidget
```typescript
interface MarketOverviewWidgetProps {
  indices: string[];
  showChange?: boolean;
  showVolume?: boolean;
  refreshInterval?: number;
}

// 표시 내용
- NASDAQ: 15,234.56 (+1.23%)
- S&P 500: 4,567.89 (+0.89%)
- DOW: 34,567.89 (+0.56%)
```

### WatchlistWidget
```typescript
interface WatchlistWidgetProps {
  tickers: string[];
  columns?: ('price' | 'change' | 'volume' | 'marketCap')[];
  sortable?: boolean;
  editable?: boolean;
  maxItems?: number;
}
```

### NewsWidget
```typescript
interface NewsWidgetProps {
  source?: 'all' | 'reuters' | 'bloomberg' | 'cnbc';
  category?: 'all' | 'market' | 'company' | 'economy';
  maxItems?: number;
  showSentiment?: boolean;
  autoRefresh?: number;
}
```

### PortfolioSummaryWidget
```typescript
interface PortfolioSummaryWidgetProps {
  showChart?: boolean;
  showTopMovers?: boolean;
  showAllocation?: boolean;
  period?: 'today' | 'week' | 'month' | 'year' | 'all';
}
```

## 🤖 AI Components (AI 관련 컴포넌트)

### AIAnalysisPanel
```typescript
interface AIAnalysisPanelProps {
  ticker: string;
  analysisType?: 'full' | 'technical' | 'fundamental' | 'sentiment';
  autoRefresh?: boolean;
  showHistory?: boolean;
  onAnalysisComplete?: (result: AnalysisResult) => void;
}
```

### AIInsightCard
```typescript
interface AIInsightCardProps {
  insight: {
    title: string;
    description: string;
    confidence: number;
    type: 'bullish' | 'bearish' | 'neutral';
    timestamp: Date;
  };
  actions?: ReactNode;
  expandable?: boolean;
}
```

### AIScoreIndicator
```typescript
interface AIScoreIndicatorProps {
  score: number;
  maxScore?: number;
  label?: string;
  showRecommendation?: boolean;
  variant?: 'circular' | 'linear' | 'badge';
  size?: 'sm' | 'md' | 'lg';
}
```

### AIChatInterface
```typescript
interface AIChatInterfaceProps {
  ticker?: string;
  context?: 'general' | 'stock' | 'portfolio' | 'market';
  suggestions?: string[];
  onSend?: (message: string) => void;
}
```

## 📊 Stock Components (주식 특화 컴포넌트)

### StockCard
```typescript
interface StockCardProps {
  ticker: string;
  showChart?: boolean;
  showMetrics?: boolean;
  showActions?: boolean;
  variant?: 'compact' | 'detailed' | 'mini';
  onClick?: () => void;
}
```

### StockSearch
```typescript
interface StockSearchProps {
  onSelect?: (ticker: string) => void;
  placeholder?: string;
  showRecent?: boolean;
  showPopular?: boolean;
  filters?: StockFilter[];
}

interface StockFilter {
  type: 'sector' | 'marketCap' | 'pe' | 'dividend';
  value?: any;
}
```

### PriceDisplay
```typescript
interface PriceDisplayProps {
  price: number;
  change: number;
  changePercent: number;
  previousClose?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showArrow?: boolean;
  animate?: boolean;
}
```

### OrderBook
```typescript
interface OrderBookProps {
  ticker: string;
  bids: OrderLevel[];
  asks: OrderLevel[];
  spread?: number;
  depth?: number;
  realtime?: boolean;
}

interface OrderLevel {
  price: number;
  volume: number;
  orders?: number;
}
```

### TechnicalIndicators
```typescript
interface TechnicalIndicatorsProps {
  ticker: string;
  indicators: string[];
  period?: number;
  showSignals?: boolean;
  compact?: boolean;
}

// 표시 지표
- RSI: 58.3 (중립)
- MACD: 매수 신호
- 볼린저 밴드: 중간선 근처
- 이동평균: 상승 추세
```

## 💼 Portfolio Components (포트폴리오 컴포넌트)

### PortfolioAllocation
```typescript
interface PortfolioAllocationProps {
  holdings: Holding[];
  groupBy?: 'stock' | 'sector' | 'assetClass';
  chartType?: 'pie' | 'treemap' | 'sunburst';
  showRebalance?: boolean;
}

interface Holding {
  ticker: string;
  shares: number;
  value: number;
  sector?: string;
  assetClass?: string;
}
```

### PerformanceChart
```typescript
interface PerformanceChartProps {
  data: PerformanceData[];
  benchmark?: string;
  period?: 'today' | '1w' | '1m' | '3m' | '6m' | '1y' | 'ytd' | 'all';
  showDrawdown?: boolean;
  showVolatility?: boolean;
}

interface PerformanceData {
  date: Date;
  value: number;
  benchmarkValue?: number;
}
```

### TransactionHistory
```typescript
interface TransactionHistoryProps {
  transactions: Transaction[];
  groupBy?: 'date' | 'ticker' | 'type';
  filters?: TransactionFilter[];
  exportable?: boolean;
}

interface Transaction {
  id: string;
  date: Date;
  ticker: string;
  type: 'buy' | 'sell';
  shares: number;
  price: number;
  fees?: number;
}
```

### RiskMetrics
```typescript
interface RiskMetricsProps {
  portfolio: Portfolio;
  metrics?: ('beta' | 'sharpe' | 'var' | 'maxDrawdown')[];
  benchmark?: string;
  period?: number;
}
```

## 🔧 Shared Utility Components (공통 유틸리티 컴포넌트)

### Tooltip
```typescript
interface TooltipProps {
  content: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click' | 'focus';
  delay?: number;
}
```

### Popover
```typescript
interface PopoverProps {
  content: ReactNode;
  trigger: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
}
```

### Dropdown
```typescript
interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
}

interface DropdownItem {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  divider?: boolean;
  disabled?: boolean;
}
```

### Avatar
```typescript
interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'away' | 'busy';
}
```

### Chip
```typescript
interface ChipProps {
  label: string;
  onDelete?: () => void;
  icon?: ReactNode;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'outlined';
}
```

## 🎯 컴포넌트 사용 가이드라인

### 1. 명명 규칙
- 컴포넌트: PascalCase (예: `StockChart`)
- 파일명: kebab-case (예: `stock-chart.tsx`)
- Props 인터페이스: `{ComponentName}Props`
- 이벤트 핸들러: `on{EventName}` (예: `onClick`)

### 2. 폴더 구조
```
components/
└── stock-chart/
    ├── StockChart.tsx        # 메인 컴포넌트
    ├── StockChart.styles.ts  # 스타일
    ├── StockChart.types.ts   # 타입 정의
    ├── StockChart.test.tsx   # 테스트
    ├── StockChart.stories.tsx # Storybook
    └── index.ts              # 익스포트
```

### 3. 컴포넌트 작성 원칙
- **단일 책임 원칙**: 한 가지 기능에 집중
- **재사용성**: 특정 비즈니스 로직에 종속되지 않음
- **조합 가능성**: 다른 컴포넌트와 쉽게 조합
- **접근성**: WCAG 2.1 AA 기준 준수
- **성능**: React.memo, useMemo 적절히 활용

### 4. 상태 관리
- **Local State**: useState (컴포넌트 내부)
- **Global State**: Zustand (앱 전역)
- **Server State**: React Query (API 데이터)
- **Form State**: React Hook Form (폼 관리)

### 5. 스타일링 전략
- **CSS-in-JS**: Emotion/Styled-components
- **Utility Classes**: Tailwind CSS
- **CSS Modules**: 격리된 스타일
- **Theme System**: 일관된 디자인 토큰

### 6. 테스팅 전략
- **Unit Test**: Jest + React Testing Library
- **Integration Test**: Cypress
- **Visual Test**: Storybook + Chromatic
- **Accessibility Test**: axe-core

### 7. 문서화
- **Props Documentation**: TypeScript 인터페이스
- **Usage Examples**: Storybook 스토리
- **API Reference**: JSDoc 주석
- **Best Practices**: README.md

## 📚 컴포넌트 라이브러리 통합

### 외부 라이브러리 활용
- **UI Framework**: shadcn/ui (기본)
- **Charts**: TradingView, Recharts
- **Tables**: TanStack Table
- **Forms**: React Hook Form
- **Date**: date-fns
- **Animation**: Framer Motion
- **Icons**: Lucide React

### 커스텀 vs 외부 컴포넌트 결정 기준
1. **커스텀 개발이 필요한 경우**:
   - 주식 특화 기능 (StockChart, AIAnalysis)
   - 브랜드 아이덴티티가 중요한 경우
   - 성능 최적화가 critical한 경우

2. **외부 라이브러리 사용이 적합한 경우**:
   - 범용적인 UI 컴포넌트 (Button, Modal)
   - 복잡한 기능 (Charts, Tables)
   - 검증된 솔루션이 있는 경우