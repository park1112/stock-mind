# 📋 StockMind - 종합 기획 요약서

## 🎯 프로젝트 개요
**StockMind**는 Supabase와 Next.js를 기반으로 한 AI 기반 실시간 주식 분석 플랫폼입니다. NASDAQ 상장 기업을 중심으로 Claude API를 활용한 심층 분석과 실시간 시장 데이터를 제공하여 투자자들의 의사결정을 지원합니다.

## 📁 생성된 기획 문서 목록

### 1. **SITE_ARCHITECTURE.md**
- 전체 사이트 구조 및 계층
- 반응형 디자인 전략
- UI/UX 디자인 원칙
- 색상 체계 및 타이포그래피
- 사용자 흐름 개요
- 접근 권한 레벨 (Public/Free/Pro/Enterprise)
- 국제화 전략
- SEO 및 메타데이터 설계
- 성능 최적화 전략

### 2. **PAGE_STRUCTURE_DETAILS.md**
- 각 페이지별 상세 구조
- 메뉴 계층 및 구성
- 페이지별 컴포넌트 배치
- 8개 주요 섹션의 세부 페이지
  - 홈/대시보드
  - 시장
  - 종목
  - 포트폴리오
  - AI 분석
  - 알림
  - 인사이트
  - 설정
- 인증 관련 페이지
- 모바일 특화 페이지
- 관리자 페이지

### 3. **COMPONENT_ARCHITECTURE.md**
- 컴포넌트 계층 구조
- 12개 카테고리별 컴포넌트 설계
  - Core Components
  - Layout Components
  - Navigation Components
  - Data Display Components
  - Data Entry Components
  - Feedback Components
  - Chart Components
  - Widget Components
  - AI Components
  - Stock Components
  - Portfolio Components
  - Shared Utility Components
- TypeScript 인터페이스 정의
- 컴포넌트 사용 가이드라인
- 외부 라이브러리 통합 전략

### 4. **USER_JOURNEY_FLOWS.md**
- 4개 사용자 페르소나 정의
  - 초보 투자자
  - 액티브 트레이더
  - 장기 투자자
  - 전문 투자자
- 핵심 사용자 여정
  - 신규 사용자 온보딩
  - 주식 검색 및 분석
  - 포트폴리오 관리
  - 실시간 모니터링
- 주요 사용 시나리오
- 상호작용 패턴
- 디바이스별 인터랙션
- 게임화 요소
- 개인화 전략

### 5. **NAVIGATION_INFORMATION_ARCHITECTURE.md**
- 정보 아키텍처 계층 구조
- 내비게이션 시스템 설계
  - Primary Navigation
  - Secondary Navigation
  - Utility Navigation
- 검색 시스템
- URL 구조 및 라우팅
- 내비게이션 패턴
- 접근성 고려사항
- 키보드 내비게이션
- 반응형 내비게이션 전략
- 권한별 메뉴 관리
- 다국어 내비게이션

### 6. **DATA_FLOW_STATE_MANAGEMENT.md**
- 데이터 아키텍처 개요
- 상태 관리 아키텍처
  - Zustand (Global State)
  - React Query (Server State)
  - Local Storage
- 데이터 플로우 패턴
  - 실시간 가격 업데이트
  - AI 분석 요청
  - 포트폴리오 동기화
- Supabase 통합
  - Database Schema
  - Realtime Subscriptions
  - Edge Functions
- 캐싱 전략
- 성능 최적화
- 오프라인 지원
- 모니터링 및 디버깅

## 🏗️ 기술 스택

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + React Query
- **Charts**: TradingView + Recharts
- **Animation**: Framer Motion

### Backend
- **Database**: Supabase (PostgreSQL)
- **Real-time**: Supabase Realtime + WebSocket
- **Authentication**: Supabase Auth
- **AI Integration**: Claude API
- **Stock Data**: Polygon.io / Alpha Vantage

### Infrastructure
- **Hosting**: Vercel
- **CDN**: Cloudflare
- **Monitoring**: Sentry + Google Analytics
- **CI/CD**: GitHub Actions

## 🎯 핵심 기능

### 1. 실시간 기능
- 실시간 주가 업데이트
- WebSocket 기반 가격 스트리밍
- 실시간 알림 시스템
- 라이브 차트 업데이트

### 2. AI 분석
- Claude API 기반 종합 분석
- 재무/기술적/센티먼트 분석
- AI 투자 점수 (1-10)
- 분석 이력 관리 및 비교

### 3. 포트폴리오 관리
- 포트폴리오 추적
- 수익률 분석
- 리밸런싱 제안
- 거래 내역 관리

### 4. 데이터 시각화
- TradingView 차트 통합
- 섹터별 히트맵
- 포트폴리오 배분 차트
- 성과 분석 그래프

## 🚀 구현 로드맵

### Phase 1: MVP (4주)
- ✅ 기본 인증 시스템
- ✅ 대시보드 구현
- ✅ 종목 검색 및 상세
- ✅ 기본 AI 분석
- ✅ 실시간 가격 표시

### Phase 2: 핵심 기능 (4주)
- 포트폴리오 관리
- 고급 차트 기능
- 알림 시스템
- 분석 이력 관리
- 모바일 최적화

### Phase 3: 고급 기능 (4주)
- 백테스팅 엔진
- 소셜 트레이딩
- API 제공
- 고급 AI 기능
- 엔터프라이즈 기능

### Phase 4: 최적화 (2주)
- 성능 최적화
- 보안 강화
- 테스트 완성
- 문서화
- 배포 준비

## 💰 수익 모델

### 구독 티어
1. **Free** ($0/월)
   - 일일 5회 AI 분석
   - 10개 관심 종목
   - 기본 차트

2. **Pro** ($29/월)
   - 무제한 AI 분석
   - 100개 관심 종목
   - 고급 차트 및 지표
   - 실시간 알림

3. **Premium** ($99/월)
   - Pro의 모든 기능
   - API 접근
   - 백테스팅
   - 우선 지원

4. **Enterprise** (맞춤 가격)
   - 무제한 API
   - 전용 서버
   - 커스텀 기능
   - SLA 보장

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: #1976D2 (Blue)
- **Success**: #26A69A (Green)
- **Danger**: #EF5350 (Red)
- **Warning**: #FFA726 (Orange)
- **Info**: #7E57C2 (Purple)

### 반응형 브레이크포인트
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### 테마
- Light Mode (기본)
- Dark Mode
- Auto (시스템 설정 따름)

## 📊 성공 지표 (KPIs)

### 사용자 지표
- DAU/MAU 비율 > 40%
- 7일 리텐션 > 60%
- 30일 리텐션 > 40%
- 무료→유료 전환율 > 5%

### 성능 지표
- 초기 로딩 < 3초
- API 응답 < 200ms
- 실시간 지연 < 100ms
- Lighthouse 점수 > 90

### 비즈니스 지표
- 월간 수익 성장률 > 20%
- 고객 만족도 > 4.5/5
- 유료 사용자 이탈률 < 5%
- API 사용률 증가 > 30%

## 🔐 보안 및 컴플라이언스

### 보안 조치
- JWT 기반 인증
- API Rate Limiting
- SQL Injection 방지
- XSS/CSRF 보호
- 데이터 암호화

### 규정 준수
- GDPR 준수
- 개인정보보호법 준수
- 투자 조언 면책 고지
- 금융 데이터 라이센스

## 📝 다음 단계

### 즉시 시작 가능한 작업
1. Next.js + Supabase 프로젝트 초기 설정
2. 데이터베이스 스키마 구현
3. 인증 시스템 구축
4. 기본 UI 컴포넌트 개발
5. 실시간 가격 API 연동

### 준비가 필요한 작업
1. Claude API 키 발급 및 설정
2. 주식 데이터 API 선택 및 계약
3. 도메인 및 호스팅 준비
4. 디자인 에셋 제작
5. 법적 문서 준비

## 📚 참고 자료

### 기술 문서
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Claude API Documentation](https://docs.anthropic.com)
- [TradingView Widgets](https://www.tradingview.com/widget/)

### 디자인 리소스
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

### 데이터 소스
- [Polygon.io](https://polygon.io)
- [Alpha Vantage](https://www.alphavantage.co)
- [SEC EDGAR](https://www.sec.gov/edgar)

---

## 💡 핵심 차별화 요소

1. **AI 우선 접근**: Claude API를 활용한 깊이 있는 분석
2. **실시간 통합**: 분석과 실시간 데이터의 완벽한 결합
3. **이력 추적**: 시간에 따른 분석 변화 추적 및 비교
4. **NASDAQ 특화**: NASDAQ 시장에 최적화된 기능
5. **원클릭 자동화**: 복잡한 분석을 단순한 UX로 제공

---

이 기획서를 바탕으로 체계적이고 확장 가능한 AI 기반 주식 분석 플랫폼을 구축할 수 있습니다. 각 문서는 구현 단계에서 참조할 수 있는 상세한 가이드라인을 제공합니다.