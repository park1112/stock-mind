# 🔨 StockMind 코드 생성 준비 계획

## 📌 개요
이 문서는 IMPLEMENTATION_CHECKLIST.md의 각 항목에 대한 실제 코드 생성 계획입니다.
각 섹션은 즉시 생성 가능한 코드 템플릿과 파일 구조를 포함합니다.

## 🎯 즉시 생성 가능한 코드 (Day 1)

### 1. 프로젝트 초기화 코드

#### 📁 프로젝트 구조 생성 스크립트
```bash
# setup-project.sh
#!/bin/bash

# 프로젝트 디렉토리 구조 생성
mkdir -p src/{app,components,lib,hooks,stores,types,utils}
mkdir -p src/components/{core,layout,navigation,data-display,data-entry,feedback,charts,widgets,ai,stock,portfolio,shared}
mkdir -p src/app/{auth,market,stocks,portfolio,ai-analysis,alerts,insights,settings}
mkdir -p src/lib/{supabase,api,utils}
mkdir -p public/images/{icons,illustrations}
```

#### 📄 package.json 설정
**참조**: `/SITE_ARCHITECTURE.md#기술-스택`
```json
{
  "name": "stock-mind",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write ."
  },
  "dependencies": {
    // Core
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    
    // State Management
    "@supabase/supabase-js": "^2.38.0",
    "zustand": "^4.4.0",
    "@tanstack/react-query": "^5.0.0",
    
    // UI
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.290.0",
    "@radix-ui/react-dialog": "^1.0.5",
    
    // Charts
    "recharts": "^2.9.0",
    "lightweight-charts": "^4.1.0",
    
    // Utilities
    "date-fns": "^2.30.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

### 2. 환경 변수 템플릿

#### 📄 .env.local.example
**참조**: `/DATA_FLOW_STATE_MANAGEMENT.md#supabase-통합`
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Claude AI
CLAUDE_API_KEY=your_claude_api_key
CLAUDE_API_VERSION=2024-01-01

# Stock Market APIs
POLYGON_API_KEY=your_polygon_api_key
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key

# WebSocket
NEXT_PUBLIC_WS_URL=wss://your-websocket-url

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Sentry (Optional)
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
```

### 3. TypeScript 설정

#### 📄 tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/stores/*": ["./src/stores/*"],
      "@/types/*": ["./src/types/*"],
      "@/utils/*": ["./src/utils/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 🏗️ Phase 1: 데이터베이스 스키마 (Supabase)

### 📄 supabase/migrations/001_initial_schema.sql
**참조**: `/DATA_FLOW_STATE_MANAGEMENT.md#database-schema`

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  username TEXT,
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro', 'premium', 'enterprise')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  settings JSONB DEFAULT '{
    "theme": "light",
    "notifications": true,
    "language": "ko"
  }'::jsonb
);

-- Stocks table
CREATE TABLE stocks (
  ticker TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  company_name_ko TEXT,
  sector TEXT,
  industry TEXT,
  market_cap BIGINT,
  description TEXT,
  logo_url TEXT,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Portfolios table
CREATE TABLE portfolios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES stocks(ticker),
  shares DECIMAL(10, 2) NOT NULL,
  avg_cost DECIMAL(10, 2) NOT NULL,
  current_value DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, ticker)
);

-- Watchlist table
CREATE TABLE watchlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES stocks(ticker),
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  notes TEXT,
  target_price DECIMAL(10, 2),
  stop_loss DECIMAL(10, 2),
  UNIQUE(user_id, ticker)
);

-- AI Analyses table
CREATE TABLE ai_analyses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticker TEXT REFERENCES stocks(ticker),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  analysis_type TEXT CHECK (analysis_type IN ('full', 'technical', 'fundamental', 'sentiment')),
  analysis_data JSONB NOT NULL,
  score DECIMAL(3, 1) CHECK (score >= 0 AND score <= 10),
  recommendation TEXT CHECK (recommendation IN ('strong_buy', 'buy', 'hold', 'sell', 'strong_sell')),
  confidence DECIMAL(3, 2) CHECK (confidence >= 0 AND confidence <= 1),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Alerts table
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT,
  alert_type TEXT NOT NULL CHECK (alert_type IN ('price_above', 'price_below', 'percent_change', 'ai_signal', 'news')),
  conditions JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  triggered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES stocks(ticker),
  type TEXT CHECK (type IN ('buy', 'sell')),
  shares DECIMAL(10, 2) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  fees DECIMAL(10, 2) DEFAULT 0,
  executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  notes TEXT
);

-- Create indexes
CREATE INDEX idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX idx_watchlist_user_id ON watchlist(user_id);
CREATE INDEX idx_ai_analyses_ticker ON ai_analyses(ticker);
CREATE INDEX idx_ai_analyses_created_at ON ai_analyses(created_at DESC);
CREATE INDEX idx_alerts_user_id ON alerts(user_id);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_executed_at ON transactions(executed_at DESC);

-- Row Level Security
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own portfolio" ON portfolios
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can modify own portfolio" ON portfolios
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own watchlist" ON watchlist
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can modify own watchlist" ON watchlist
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own alerts" ON alerts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can modify own alerts" ON alerts
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own transactions" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own transactions" ON transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

---

## 🎨 Phase 2: 디자인 시스템 코드

### 📄 tailwind.config.ts
**참조**: `/SITE_ARCHITECTURE.md#색상-체계`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: '#1976D2',
          50: '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#2196F3',
          600: '#1E88E5',
          700: '#1976D2',
          800: '#1565C0',
          900: '#0D47A1',
        },
        // Success (Green)
        success: {
          DEFAULT: '#26A69A',
          light: '#4DB6AC',
          dark: '#00897B',
        },
        // Danger (Red)
        danger: {
          DEFAULT: '#EF5350',
          light: '#E57373',
          dark: '#C62828',
        },
        // Warning (Orange)
        warning: {
          DEFAULT: '#FFA726',
          light: '#FFB74D',
          dark: '#F57C00',
        },
        // Info (Purple)
        info: {
          DEFAULT: '#7E57C2',
          light: '#9575CD',
          dark: '#5E35B1',
        },
        // Neutral
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        xs: ['12px', '16px'],
        sm: ['14px', '20px'],
        base: ['16px', '24px'],
        lg: ['20px', '28px'],
        xl: ['24px', '32px'],
        '2xl': ['32px', '40px'],
        '3xl': ['48px', '56px'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}

export default config
```

### 📄 src/styles/globals.css
```css
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';

@layer base {
  :root {
    --primary: 201 71% 47%;
    --primary-foreground: 0 0% 100%;
    
    --success: 174 42% 41%;
    --success-foreground: 0 0% 100%;
    
    --danger: 1 65% 63%;
    --danger-foreground: 0 0% 100%;
    
    --warning: 32 100% 58%;
    --warning-foreground: 0 0% 0%;
    
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    
    --card: 0 0% 100%;
    --card-foreground: 0 0% 3.9%;
    
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    
    --radius: 0.5rem;
  }
  
  .dark {
    --primary: 201 71% 47%;
    --primary-foreground: 0 0% 100%;
    
    --success: 174 42% 41%;
    --success-foreground: 0 0% 100%;
    
    --danger: 1 65% 63%;
    --danger-foreground: 0 0% 100%;
    
    --warning: 32 100% 58%;
    --warning-foreground: 0 0% 0%;
    
    --background: 0 0% 7%;
    --foreground: 0 0% 98%;
    
    --card: 0 0% 11.8%;
    --card-foreground: 0 0% 98%;
    
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
  
  h1 {
    @apply text-3xl font-bold;
  }
  
  h2 {
    @apply text-2xl font-semibold;
  }
  
  h3 {
    @apply text-xl font-semibold;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary text-primary-foreground hover:bg-primary/90;
  }
  
  .btn-success {
    @apply bg-success text-success-foreground hover:bg-success/90;
  }
  
  .btn-danger {
    @apply bg-danger text-danger-foreground hover:bg-danger/90;
  }
  
  .card {
    @apply bg-card text-card-foreground rounded-lg border shadow-sm;
  }
  
  .input {
    @apply flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm;
  }
}

@layer utilities {
  .animate-in {
    animation: fadeIn 0.5s ease-in-out;
  }
  
  .text-gradient {
    @apply bg-gradient-to-r from-primary to-info bg-clip-text text-transparent;
  }
  
  .glass {
    @apply bg-white/10 backdrop-blur-md;
  }
}
```

---

## 🧩 Phase 3: Core 컴포넌트 코드

### 📄 src/components/core/Button.tsx
**참조**: `/COMPONENT_ARCHITECTURE.md#button`

```typescript
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        danger: 'bg-danger text-danger-foreground hover:bg-danger/90',
        success: 'bg-success text-success-foreground hover:bg-success/90',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 py-2',
        lg: 'h-11 px-8',
        xl: 'h-12 px-10 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  icon?: React.ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, icon, loading, fullWidth, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(
          buttonVariants({ variant, size }),
          fullWidth && 'w-full',
          className
        )}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {!loading && icon && <span className="mr-2">{icon}</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
```

### 📄 src/components/core/Card.tsx
**참조**: `/COMPONENT_ARCHITECTURE.md#card`

```typescript
import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  hoverable?: boolean;
  bordered?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    className, 
    title, 
    subtitle, 
    actions, 
    footer, 
    hoverable = false,
    bordered = true,
    shadow = 'sm',
    children,
    ...props 
  }, ref) => {
    const shadowClasses = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg bg-card text-card-foreground',
          bordered && 'border',
          shadowClasses[shadow],
          hoverable && 'transition-shadow hover:shadow-lg cursor-pointer',
          className
        )}
        {...props}
      >
        {(title || subtitle || actions) && (
          <div className="flex items-start justify-between p-6 pb-4">
            <div>
              {title && <h3 className="text-lg font-semibold">{title}</h3>}
              {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
            </div>
            {actions && <div className="ml-4">{actions}</div>}
          </div>
        )}
        
        <div className="px-6 pb-6">
          {children}
        </div>
        
        {footer && (
          <div className="border-t px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };
```

---

## 🔄 Phase 4: 상태 관리 코드

### 📄 src/stores/userStore.ts
**참조**: `/DATA_FLOW_STATE_MANAGEMENT.md#user-store`

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase/client';

export type SubscriptionTier = 'free' | 'pro' | 'premium' | 'enterprise';

export interface User {
  id: string;
  email: string;
  username?: string;
  fullName?: string;
  avatarUrl?: string;
  createdAt: Date;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'ko' | 'en';
  notifications: boolean;
  defaultView: 'grid' | 'list';
}

interface UserStore {
  // State
  user: User | null;
  isAuthenticated: boolean;
  subscription: SubscriptionTier;
  preferences: UserPreferences;
  isLoading: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (email: string, password: string, username?: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  checkAuth: () => Promise<void>;
  
  // Computed
  hasProAccess: () => boolean;
  getAIAnalysisLimit: () => number;
}

const defaultPreferences: UserPreferences = {
  theme: 'light',
  language: 'ko',
  notifications: true,
  defaultView: 'grid',
};

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        subscription: 'free',
        preferences: defaultPreferences,
        isLoading: false,
        
        // Login action
        login: async (email: string, password: string) => {
          set({ isLoading: true });
          try {
            const { data, error } = await supabase.auth.signInWithPassword({
              email,
              password,
            });
            
            if (error) throw error;
            
            if (data.user) {
              set({
                user: {
                  id: data.user.id,
                  email: data.user.email!,
                  createdAt: new Date(data.user.created_at),
                },
                isAuthenticated: true,
                isLoading: false,
              });
            }
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },
        
        // Logout action
        logout: async () => {
          await supabase.auth.signOut();
          set({
            user: null,
            isAuthenticated: false,
            subscription: 'free',
          });
        },
        
        // Signup action
        signup: async (email: string, password: string, username?: string) => {
          set({ isLoading: true });
          try {
            const { data, error } = await supabase.auth.signUp({
              email,
              password,
              options: {
                data: { username },
              },
            });
            
            if (error) throw error;
            
            if (data.user) {
              set({
                user: {
                  id: data.user.id,
                  email: data.user.email!,
                  username,
                  createdAt: new Date(data.user.created_at),
                },
                isAuthenticated: true,
                isLoading: false,
              });
            }
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },
        
        // Update profile
        updateProfile: async (updates: Partial<User>) => {
          const user = get().user;
          if (!user) return;
          
          // Update in database
          const { error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', user.id);
          
          if (!error) {
            set({
              user: { ...user, ...updates },
            });
          }
        },
        
        // Update preferences
        updatePreferences: (prefs: Partial<UserPreferences>) => {
          set((state) => ({
            preferences: { ...state.preferences, ...prefs },
          }));
        },
        
        // Check authentication status
        checkAuth: async () => {
          const { data: { session } } = await supabase.auth.getSession();
          
          if (session?.user) {
            set({
              user: {
                id: session.user.id,
                email: session.user.email!,
                createdAt: new Date(session.user.created_at),
              },
              isAuthenticated: true,
            });
          }
        },
        
        // Computed properties
        hasProAccess: () => {
          const tier = get().subscription;
          return ['pro', 'premium', 'enterprise'].includes(tier);
        },
        
        getAIAnalysisLimit: () => {
          const tier = get().subscription;
          const limits = {
            free: 5,
            pro: 100,
            premium: -1, // unlimited
            enterprise: -1,
          };
          return limits[tier];
        },
      }),
      {
        name: 'user-storage',
        partialize: (state) => ({
          preferences: state.preferences,
        }),
      }
    )
  )
);
```

### 📄 src/stores/marketStore.ts
**참조**: `/DATA_FLOW_STATE_MANAGEMENT.md#market-store`

```typescript
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  timestamp: Date;
}

export interface Stock {
  ticker: string;
  companyName: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
}

export interface SectorData {
  name: string;
  performance: number;
  topStocks: Stock[];
}

type MarketStatus = 'pre-market' | 'open' | 'after-hours' | 'closed';

interface MarketStore {
  // State
  indices: MarketIndex[];
  trendingStocks: Stock[];
  sectorPerformance: SectorData[];
  marketStatus: MarketStatus;
  lastUpdate: Date | null;
  
  // WebSocket
  wsConnection: WebSocket | null;
  isConnected: boolean;
  
  // Actions
  fetchMarketData: () => Promise<void>;
  updateIndex: (index: MarketIndex) => void;
  updateStock: (ticker: string, updates: Partial<Stock>) => void;
  connectWebSocket: () => void;
  disconnectWebSocket: () => void;
  subscribeToStock: (ticker: string) => void;
  unsubscribeFromStock: (ticker: string) => void;
  
  // Computed
  getStock: (ticker: string) => Stock | undefined;
  getTopGainers: (limit?: number) => Stock[];
  getTopLosers: (limit?: number) => Stock[];
  getMarketSentiment: () => 'bullish' | 'bearish' | 'neutral';
}

export const useMarketStore = create<MarketStore>()(
  devtools(
    (set, get) => ({
      // Initial state
      indices: [],
      trendingStocks: [],
      sectorPerformance: [],
      marketStatus: 'closed',
      lastUpdate: null,
      wsConnection: null,
      isConnected: false,
      
      // Fetch market data
      fetchMarketData: async () => {
        try {
          // Fetch indices
          const indicesResponse = await fetch('/api/market/indices');
          const indices = await indicesResponse.json();
          
          // Fetch trending stocks
          const trendingResponse = await fetch('/api/market/trending');
          const trending = await trendingResponse.json();
          
          // Fetch sector performance
          const sectorsResponse = await fetch('/api/market/sectors');
          const sectors = await sectorsResponse.json();
          
          set({
            indices,
            trendingStocks: trending,
            sectorPerformance: sectors,
            lastUpdate: new Date(),
          });
        } catch (error) {
          console.error('Failed to fetch market data:', error);
        }
      },
      
      // Update index
      updateIndex: (index: MarketIndex) => {
        set((state) => ({
          indices: state.indices.map((i) =>
            i.symbol === index.symbol ? index : i
          ),
        }));
      },
      
      // Update stock
      updateStock: (ticker: string, updates: Partial<Stock>) => {
        set((state) => ({
          trendingStocks: state.trendingStocks.map((s) =>
            s.ticker === ticker ? { ...s, ...updates } : s
          ),
        }));
      },
      
      // WebSocket connection
      connectWebSocket: () => {
        const ws = new WebSocket(process.env.NEXT_PUBLIC_WS_URL || '');
        
        ws.onopen = () => {
          console.log('WebSocket connected');
          set({ wsConnection: ws, isConnected: true });
        };
        
        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          
          if (data.type === 'price_update') {
            get().updateStock(data.ticker, {
              price: data.price,
              change: data.change,
              changePercent: data.changePercent,
            });
          }
        };
        
        ws.onerror = (error) => {
          console.error('WebSocket error:', error);
        };
        
        ws.onclose = () => {
          console.log('WebSocket disconnected');
          set({ wsConnection: null, isConnected: false });
          
          // Attempt to reconnect after 5 seconds
          setTimeout(() => {
            get().connectWebSocket();
          }, 5000);
        };
        
        set({ wsConnection: ws });
      },
      
      // Disconnect WebSocket
      disconnectWebSocket: () => {
        const ws = get().wsConnection;
        if (ws) {
          ws.close();
          set({ wsConnection: null, isConnected: false });
        }
      },
      
      // Subscribe to stock updates
      subscribeToStock: (ticker: string) => {
        const ws = get().wsConnection;
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            action: 'subscribe',
            ticker,
          }));
        }
      },
      
      // Unsubscribe from stock updates
      unsubscribeFromStock: (ticker: string) => {
        const ws = get().wsConnection;
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            action: 'unsubscribe',
            ticker,
          }));
        }
      },
      
      // Get specific stock
      getStock: (ticker: string) => {
        return get().trendingStocks.find((s) => s.ticker === ticker);
      },
      
      // Get top gainers
      getTopGainers: (limit = 5) => {
        return get()
          .trendingStocks
          .filter((s) => s.changePercent > 0)
          .sort((a, b) => b.changePercent - a.changePercent)
          .slice(0, limit);
      },
      
      // Get top losers
      getTopLosers: (limit = 5) => {
        return get()
          .trendingStocks
          .filter((s) => s.changePercent < 0)
          .sort((a, b) => a.changePercent - b.changePercent)
          .slice(0, limit);
      },
      
      // Get market sentiment
      getMarketSentiment: () => {
        const stocks = get().trendingStocks;
        if (stocks.length === 0) return 'neutral';
        
        const gainers = stocks.filter((s) => s.changePercent > 0).length;
        const losers = stocks.filter((s) => s.changePercent < 0).length;
        
        if (gainers > losers * 1.5) return 'bullish';
        if (losers > gainers * 1.5) return 'bearish';
        return 'neutral';
      },
    })
  )
);
```

---

## 🚀 즉시 실행 가능한 명령어 시퀀스

### Step 1: 프로젝트 초기화
```bash
# 1. Next.js 프로젝트 생성
npx create-next-app@latest stock-mind --typescript --tailwind --app

# 2. 프로젝트 디렉토리로 이동
cd stock-mind

# 3. 필수 패키지 설치
npm install @supabase/supabase-js zustand @tanstack/react-query framer-motion lucide-react date-fns recharts lightweight-charts clsx tailwind-merge class-variance-authority @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs

# 4. 개발 패키지 설치
npm install -D @types/node prettier eslint @tailwindcss/forms @tailwindcss/typography
```

### Step 2: 프로젝트 구조 생성
```bash
# 디렉토리 구조 생성
mkdir -p src/{app,components,lib,hooks,stores,types,utils}
mkdir -p src/components/{core,layout,navigation,data-display,data-entry,feedback,charts,widgets,ai,stock,portfolio,shared}
mkdir -p src/app/{auth,market,stocks,portfolio,ai-analysis,alerts,insights,settings}
mkdir -p src/lib/{supabase,api,utils}
mkdir -p public/images/{icons,illustrations}
mkdir -p supabase/migrations
```

### Step 3: 환경 변수 설정
```bash
# .env.local 파일 생성
cp .env.local.example .env.local
# 이후 실제 API 키 입력
```

### Step 4: Supabase 설정
```bash
# Supabase CLI 설치
npm install -g supabase

# Supabase 프로젝트 초기화
supabase init

# 로컬 개발 환경 시작
supabase start

# 마이그레이션 실행
supabase migration up
```

### Step 5: 개발 서버 실행
```bash
# 개발 서버 시작
npm run dev
```

---

## 📝 코드 생성 우선순위

### 🔴 Critical (Day 1-2)
1. ✅ 프로젝트 초기화 코드
2. ✅ 환경 변수 설정
3. ✅ TypeScript 설정
4. ✅ Tailwind 설정
5. ✅ 데이터베이스 스키마

### 🟡 High Priority (Day 3-5)
1. ✅ 디자인 시스템 (colors, typography)
2. ✅ Core 컴포넌트 (Button, Card, Input)
3. ✅ 상태 관리 (userStore, marketStore)
4. ⏳ Supabase 클라이언트 설정
5. ⏳ 인증 시스템

### 🟢 Medium Priority (Week 2)
1. ⏳ Layout 컴포넌트
2. ⏳ Navigation 시스템
3. ⏳ 대시보드 페이지
4. ⏳ WebSocket 연결
5. ⏳ 차트 컴포넌트

### 🔵 Low Priority (Week 3+)
1. ⏳ AI 분석 시스템
2. ⏳ 알림 시스템
3. ⏳ 모바일 최적화
4. ⏳ 테스트 코드
5. ⏳ 배포 설정

---

이 계획을 통해 StockMind 플랫폼의 코드를 체계적으로 생성할 수 있습니다. 각 단계별로 필요한 코드는 이미 준비되어 있으며, 즉시 복사하여 사용할 수 있습니다.