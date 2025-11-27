# 🔄 StockMind - 데이터 플로우 및 상태 관리 아키텍처

## 📊 데이터 아키텍처 개요

### 데이터 소스 계층
```
External APIs
├── Stock Market APIs (실시간 주가)
│   ├── Polygon.io
│   ├── Alpha Vantage
│   └── Yahoo Finance
├── Claude API (AI 분석)
├── News APIs (뉴스/센티먼트)
│   ├── NewsAPI
│   ├── Bloomberg
│   └── Reuters
└── Financial Data APIs (재무 데이터)
    ├── SEC EDGAR
    └── Financial Modeling Prep
```

### 데이터 저장 계층
```
Supabase (PostgreSQL)
├── Persistent Storage
│   ├── Users
│   ├── Portfolios
│   ├── Stock Analysis
│   └── Transaction History
├── Real-time Subscriptions
│   ├── Price Updates
│   ├── Alerts
│   └── News Feed
└── Edge Functions
    ├── AI Analysis Trigger
    ├── Alert Processing
    └── Data Aggregation
```

### 클라이언트 상태 관리
```
Client State
├── Zustand (Global State)
│   ├── User Store
│   ├── Portfolio Store
│   ├── Market Store
│   └── UI Store
├── React Query (Server State)
│   ├── API Cache
│   ├── Optimistic Updates
│   └── Background Refetch
└── Local Storage
    ├── User Preferences
    ├── Recent Searches
    └── Offline Cache
```

## 🏗️ 상태 관리 아키텍처

### 1. Global State Management (Zustand)

#### User Store
```typescript
interface UserStore {
  // State
  user: User | null;
  isAuthenticated: boolean;
  subscription: SubscriptionTier;
  preferences: UserPreferences;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Partial<User>) => Promise<void>;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  
  // Computed
  get hasProAccess(): boolean;
  get aiAnalysisLimit(): number;
}

const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  subscription: 'free',
  preferences: defaultPreferences,
  
  login: async (credentials) => {
    const user = await authAPI.login(credentials);
    set({ user, isAuthenticated: true });
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false });
    authAPI.logout();
  },
  
  get hasProAccess() {
    return ['pro', 'premium', 'enterprise'].includes(get().subscription);
  }
}));
```

#### Portfolio Store
```typescript
interface PortfolioStore {
  // State
  holdings: Holding[];
  watchlist: string[];
  transactions: Transaction[];
  performance: PerformanceMetrics;
  
  // Actions
  addToWatchlist: (ticker: string) => void;
  removeFromWatchlist: (ticker: string) => void;
  addHolding: (holding: Holding) => Promise<void>;
  updateHolding: (id: string, updates: Partial<Holding>) => Promise<void>;
  recordTransaction: (transaction: Transaction) => Promise<void>;
  
  // Real-time
  subscribeToPortfolioUpdates: () => () => void;
  
  // Computed
  get totalValue(): number;
  get dailyChange(): number;
  get topPerformers(): Holding[];
}
```

#### Market Store
```typescript
interface MarketStore {
  // State
  indices: MarketIndex[];
  trendingStocks: Stock[];
  sectorPerformance: SectorData[];
  marketStatus: 'pre-market' | 'open' | 'after-hours' | 'closed';
  
  // Actions
  fetchMarketData: () => Promise<void>;
  subscribeToMarketUpdates: () => () => void;
  updateIndex: (index: MarketIndex) => void;
  
  // WebSocket
  wsConnection: WebSocket | null;
  connectWebSocket: () => void;
  disconnectWebSocket: () => void;
  
  // Computed
  get marketSentiment(): 'bullish' | 'bearish' | 'neutral';
  get topGainers(): Stock[];
  get topLosers(): Stock[];
}
```

#### UI Store
```typescript
interface UIStore {
  // State
  theme: 'light' | 'dark' | 'auto';
  sidebarCollapsed: boolean;
  activeModal: string | null;
  notifications: Notification[];
  loading: Record<string, boolean>;
  
  // Actions
  setTheme: (theme: Theme) => void;
  toggleSidebar: () => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  setLoading: (key: string, isLoading: boolean) => void;
  
  // Computed
  get isDarkMode(): boolean;
  get hasActiveModal(): boolean;
}
```

### 2. Server State Management (React Query)

#### Query Configuration
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5분
      cacheTime: 1000 * 60 * 10, // 10분
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 2,
      retryDelay: 1000,
    },
  },
});
```

#### Custom Hooks for Data Fetching
```typescript
// 주식 데이터 훅
export function useStockData(ticker: string) {
  return useQuery({
    queryKey: ['stock', ticker],
    queryFn: () => stockAPI.getStockData(ticker),
    staleTime: 1000 * 30, // 30초
    refetchInterval: 1000 * 30, // 30초마다 갱신
  });
}

// AI 분석 훅
export function useAIAnalysis(ticker: string) {
  return useQuery({
    queryKey: ['ai-analysis', ticker],
    queryFn: () => aiAPI.analyzeStock(ticker),
    staleTime: 1000 * 60 * 60, // 1시간
    enabled: !!ticker,
  });
}

// 포트폴리오 훅
export function usePortfolio() {
  const { user } = useUserStore();
  
  return useQuery({
    queryKey: ['portfolio', user?.id],
    queryFn: () => portfolioAPI.getPortfolio(user!.id),
    enabled: !!user,
    onSuccess: (data) => {
      // Zustand store 업데이트
      usePortfolioStore.setState({ holdings: data.holdings });
    },
  });
}

// Mutation 훅
export function useAddToWatchlist() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (ticker: string) => portfolioAPI.addToWatchlist(ticker),
    onMutate: async (ticker) => {
      // Optimistic update
      await queryClient.cancelQueries(['watchlist']);
      const previousWatchlist = queryClient.getQueryData(['watchlist']);
      
      queryClient.setQueryData(['watchlist'], (old: string[]) => 
        [...old, ticker]
      );
      
      return { previousWatchlist };
    },
    onError: (err, ticker, context) => {
      // Rollback on error
      queryClient.setQueryData(['watchlist'], context?.previousWatchlist);
    },
    onSettled: () => {
      queryClient.invalidateQueries(['watchlist']);
    },
  });
}
```

## 🔄 데이터 플로우 패턴

### 1. 실시간 가격 업데이트 플로우
```
WebSocket Server
    ↓ (가격 데이터 스트림)
WebSocket Client Handler
    ↓ (메시지 파싱)
Market Store Update
    ↓ (상태 업데이트)
React Components Re-render
    ↓ (UI 업데이트)
Price Display Update
```

#### WebSocket 구현
```typescript
class PriceWebSocket {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private subscriptions = new Set<string>();
  
  connect() {
    this.ws = new WebSocket(WS_URL);
    
    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
      this.authenticate();
      this.resubscribe();
    };
    
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.handleMessage(data);
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    this.ws.onclose = () => {
      this.handleReconnect();
    };
  }
  
  subscribe(tickers: string[]) {
    tickers.forEach(ticker => this.subscriptions.add(ticker));
    
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        action: 'subscribe',
        tickers: tickers
      }));
    }
  }
  
  private handleMessage(data: PriceUpdate) {
    // Update Zustand store
    useMarketStore.getState().updatePrice(data.ticker, data.price);
    
    // Update React Query cache
    queryClient.setQueryData(
      ['stock', data.ticker],
      (old: StockData) => ({
        ...old,
        price: data.price,
        change: data.change,
        changePercent: data.changePercent
      })
    );
  }
  
  private handleReconnect() {
    if (this.reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
      const delay = Math.min(1000 * 2 ** this.reconnectAttempts, 30000);
      setTimeout(() => {
        this.reconnectAttempts++;
        this.connect();
      }, delay);
    }
  }
}
```

### 2. AI 분석 요청 플로우
```
사용자 요청
    ↓
Request Queue
    ↓
Data Collection
    ├── 실시간 가격
    ├── 재무 데이터
    └── 뉴스/센티먼트
    ↓
Claude API Call
    ↓
Response Processing
    ↓
Database Storage
    ↓
Cache Update
    ↓
UI Update
```

#### AI 분석 구현
```typescript
class AIAnalysisService {
  private queue: AnalysisRequest[] = [];
  private processing = false;
  
  async requestAnalysis(ticker: string, userId: string) {
    // 큐에 추가
    const request: AnalysisRequest = {
      id: generateId(),
      ticker,
      userId,
      timestamp: Date.now(),
      status: 'queued'
    };
    
    this.queue.push(request);
    this.processQueue();
    
    return request.id;
  }
  
  private async processQueue() {
    if (this.processing || this.queue.length === 0) return;
    
    this.processing = true;
    const request = this.queue.shift()!;
    
    try {
      // 1. 데이터 수집
      const [stockData, financials, news] = await Promise.all([
        this.fetchStockData(request.ticker),
        this.fetchFinancials(request.ticker),
        this.fetchNews(request.ticker)
      ]);
      
      // 2. Claude API 호출
      const analysis = await this.callClaudeAPI({
        ticker: request.ticker,
        stockData,
        financials,
        news
      });
      
      // 3. 결과 저장
      await this.saveAnalysis(request.userId, analysis);
      
      // 4. 캐시 업데이트
      queryClient.setQueryData(
        ['ai-analysis', request.ticker],
        analysis
      );
      
      // 5. 알림 발송
      this.notifyUser(request.userId, analysis);
      
    } catch (error) {
      this.handleError(request, error);
    } finally {
      this.processing = false;
      this.processQueue(); // 다음 요청 처리
    }
  }
}
```

### 3. 포트폴리오 동기화 플로우
```
사용자 액션 (매수/매도)
    ↓
Optimistic Update (즉시 UI 반영)
    ↓
API Call (서버 요청)
    ↓ (성공/실패)
Success: Confirm Update
Failure: Rollback
    ↓
Supabase Realtime Broadcast
    ↓
Other Clients Update
```

#### Optimistic Updates 구현
```typescript
function useUpdatePortfolio() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (transaction: Transaction) => {
      return portfolioAPI.recordTransaction(transaction);
    },
    
    onMutate: async (transaction) => {
      // 진행 중인 refetch 취소
      await queryClient.cancelQueries(['portfolio']);
      
      // 이전 상태 스냅샷
      const previousPortfolio = queryClient.getQueryData(['portfolio']);
      
      // Optimistic update
      queryClient.setQueryData(['portfolio'], (old: Portfolio) => {
        return applyTransaction(old, transaction);
      });
      
      // UI 즉시 업데이트
      usePortfolioStore.getState().recordTransaction(transaction);
      
      return { previousPortfolio };
    },
    
    onError: (err, transaction, context) => {
      // 에러 시 롤백
      if (context?.previousPortfolio) {
        queryClient.setQueryData(['portfolio'], context.previousPortfolio);
        usePortfolioStore.setState({ 
          holdings: context.previousPortfolio.holdings 
        });
      }
      
      // 에러 알림
      toast.error('거래 처리 실패');
    },
    
    onSuccess: (data) => {
      // 성공 알림
      toast.success('거래가 완료되었습니다');
    },
    
    onSettled: () => {
      // 최종 동기화
      queryClient.invalidateQueries(['portfolio']);
    }
  });
}
```

## 🔐 Supabase 통합

### Database Schema
```sql
-- 사용자 테이블
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  username TEXT,
  subscription_tier TEXT DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  settings JSONB DEFAULT '{}'::jsonb
);

-- 주식 정보 테이블
CREATE TABLE stocks (
  ticker TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  sector TEXT,
  industry TEXT,
  market_cap BIGINT,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 포트폴리오 테이블
CREATE TABLE portfolios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES stocks(ticker),
  shares DECIMAL(10, 2) NOT NULL,
  avg_cost DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, ticker)
);

-- AI 분석 테이블
CREATE TABLE ai_analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticker TEXT REFERENCES stocks(ticker),
  analysis_data JSONB NOT NULL,
  score DECIMAL(3, 1),
  recommendation TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 알림 테이블
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT,
  alert_type TEXT NOT NULL,
  conditions JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  triggered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only see their own portfolio"
  ON portfolios FOR ALL
  USING (auth.uid() = user_id);
```

### Realtime Subscriptions
```typescript
// Supabase 실시간 구독 설정
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 포트폴리오 변경 구독
function subscribeToPortfolioChanges(userId: string) {
  const subscription = supabase
    .channel('portfolio-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'portfolios',
        filter: `user_id=eq.${userId}`
      },
      (payload) => {
        handlePortfolioChange(payload);
      }
    )
    .subscribe();
  
  return () => subscription.unsubscribe();
}

// 가격 알림 구독
function subscribeToPriceAlerts(userId: string) {
  const subscription = supabase
    .channel('price-alerts')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'alerts',
        filter: `user_id=eq.${userId},triggered_at=not.is.null`
      },
      (payload) => {
        showAlertNotification(payload.new);
      }
    )
    .subscribe();
  
  return () => subscription.unsubscribe();
}
```

### Edge Functions
```typescript
// AI 분석 트리거 함수
export async function handleAIAnalysisRequest(req: Request) {
  const { ticker, userId } = await req.json();
  
  // 사용자 권한 확인
  const user = await getUserById(userId);
  if (!canRequestAnalysis(user)) {
    return new Response('Analysis limit reached', { status: 429 });
  }
  
  // 데이터 수집
  const data = await collectStockData(ticker);
  
  // Claude API 호출
  const analysis = await callClaudeAPI(data);
  
  // 결과 저장
  await saveAnalysis(ticker, analysis);
  
  // 사용자 알림
  await notifyUser(userId, analysis);
  
  return new Response(JSON.stringify(analysis), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

## 📦 캐싱 전략

### Multi-Layer Caching
```
Memory Cache (React Query)
    ↓
Browser Cache (IndexedDB)
    ↓
CDN Cache (Static Assets)
    ↓
Redis Cache (Server)
    ↓
Database
```

### Cache Invalidation Strategy
```typescript
const cacheConfig = {
  // 정적 데이터 (회사 정보, 재무제표)
  static: {
    staleTime: 1000 * 60 * 60 * 24, // 24시간
    cacheTime: 1000 * 60 * 60 * 24 * 7, // 7일
  },
  
  // 준실시간 데이터 (뉴스, AI 분석)
  semiRealtime: {
    staleTime: 1000 * 60 * 5, // 5분
    cacheTime: 1000 * 60 * 30, // 30분
  },
  
  // 실시간 데이터 (가격, 호가)
  realtime: {
    staleTime: 1000 * 10, // 10초
    cacheTime: 1000 * 60, // 1분
  }
};

// 캐시 무효화 트리거
function invalidateRelatedCaches(ticker: string) {
  queryClient.invalidateQueries(['stock', ticker]);
  queryClient.invalidateQueries(['analysis', ticker]);
  queryClient.invalidateQueries(['news', ticker]);
}
```

## 🚀 성능 최적화

### Data Fetching Optimization
```typescript
// Parallel fetching
async function fetchStockDetails(ticker: string) {
  const [price, financials, news, analysis] = await Promise.all([
    fetchPrice(ticker),
    fetchFinancials(ticker),
    fetchNews(ticker),
    fetchAnalysis(ticker)
  ]);
  
  return { price, financials, news, analysis };
}

// Prefetching
function prefetchRelatedStocks(ticker: string) {
  const relatedTickers = getRelatedTickers(ticker);
  
  relatedTickers.forEach(relatedTicker => {
    queryClient.prefetchQuery({
      queryKey: ['stock', relatedTicker],
      queryFn: () => fetchStockData(relatedTicker),
      staleTime: 1000 * 60 * 5
    });
  });
}

// Infinite queries for lists
function useInfiniteStockList(filter: StockFilter) {
  return useInfiniteQuery({
    queryKey: ['stocks', filter],
    queryFn: ({ pageParam = 0 }) => 
      fetchStocks({ ...filter, page: pageParam }),
    getNextPageParam: (lastPage, pages) => 
      lastPage.hasMore ? pages.length : undefined,
  });
}
```

### State Optimization
```typescript
// Selective subscriptions
const price = useMarketStore(state => state.stocks[ticker]?.price);
const holdings = usePortfolioStore(state => state.holdings);

// Memoization
const topPerformers = useMemo(() => {
  return holdings
    .sort((a, b) => b.performance - a.performance)
    .slice(0, 5);
}, [holdings]);

// Debounced updates
const debouncedSearch = useMemo(
  () => debounce((query: string) => {
    searchStocks(query);
  }, 300),
  []
);
```

## 🔍 데이터 동기화 및 충돌 해결

### Conflict Resolution Strategy
```typescript
interface ConflictResolution {
  strategy: 'client-wins' | 'server-wins' | 'merge' | 'manual';
  
  resolve(local: any, remote: any): any {
    switch (this.strategy) {
      case 'client-wins':
        return local;
      
      case 'server-wins':
        return remote;
      
      case 'merge':
        return this.mergeChanges(local, remote);
      
      case 'manual':
        return this.promptUserResolution(local, remote);
    }
  }
  
  mergeChanges(local: any, remote: any) {
    // Timestamp 기반 병합
    if (local.updatedAt > remote.updatedAt) {
      return { ...remote, ...local };
    }
    return { ...local, ...remote };
  }
}
```

### Offline Support
```typescript
// Service Worker for offline caching
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/stocks/')) {
    event.respondWith(
      caches.match(event.request)
        .then(response => response || fetch(event.request))
        .catch(() => caches.match('/offline.html'))
    );
  }
});

// IndexedDB for offline data
class OfflineStorage {
  private db: IDBDatabase;
  
  async saveForOffline(key: string, data: any) {
    const transaction = this.db.transaction(['offline'], 'readwrite');
    const store = transaction.objectStore('offline');
    await store.put({ key, data, timestamp: Date.now() });
  }
  
  async getOfflineData(key: string) {
    const transaction = this.db.transaction(['offline'], 'readonly');
    const store = transaction.objectStore('offline');
    return store.get(key);
  }
  
  async syncWithServer() {
    const transaction = this.db.transaction(['offline'], 'readonly');
    const store = transaction.objectStore('offline');
    const allData = await store.getAll();
    
    for (const item of allData) {
      try {
        await syncItemWithServer(item);
        await store.delete(item.key);
      } catch (error) {
        console.error('Sync failed for', item.key);
      }
    }
  }
}
```

## 📊 모니터링 및 디버깅

### State Debugging
```typescript
// Zustand DevTools
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    (set) => ({
      // store implementation
    }),
    {
      name: 'stock-mind-store',
    }
  )
);

// React Query DevTools
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  return (
    <>
      <Router />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}
```

### Performance Monitoring
```typescript
// 성능 메트릭 추적
class PerformanceMonitor {
  trackDataFetch(operation: string) {
    const startTime = performance.now();
    
    return {
      end: () => {
        const duration = performance.now() - startTime;
        this.logMetric('data_fetch', { operation, duration });
      }
    };
  }
  
  trackStateUpdate(storeName: string) {
    const startTime = performance.now();
    
    return {
      end: (updateSize: number) => {
        const duration = performance.now() - startTime;
        this.logMetric('state_update', { 
          storeName, 
          duration, 
          updateSize 
        });
      }
    };
  }
  
  logMetric(name: string, data: any) {
    // Send to analytics
    analytics.track(name, data);
    
    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${name}:`, data);
    }
  }
}
```