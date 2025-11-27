# 📚 StockMind 프로젝트 문서 인덱스

## 🎯 프로젝트 개요
**StockMind**는 AI 기반 실시간 주식 분석 플랫폼으로, NASDAQ 상장 기업을 대상으로 Claude API를 활용한 심층 분석과 실시간 시장 데이터를 제공합니다.

---

## 📁 문서 구조 및 네비게이션

### 🏗️ 1. 기획 및 설계 문서

#### [📊 SITE_ARCHITECTURE.md](/SITE_ARCHITECTURE.md)
> **전체 사이트 아키텍처 설계**
- 🎯 프로젝트 비전 및 목표
- 🏗️ 사이트 계층 구조
- 📱 반응형 디자인 전략
- 🎨 UI/UX 디자인 원칙
- 🔐 접근 권한 레벨 설계
- 🌍 국제화 전략
- 📈 성능 최적화 전략
- 🔍 SEO 및 메타데이터

#### [📄 PAGE_STRUCTURE_DETAILS.md](/PAGE_STRUCTURE_DETAILS.md)
> **페이지별 상세 구조 설계**
- 🏠 12개 주요 페이지 레이아웃
- 📊 페이지별 컴포넌트 배치
- 🗂️ 서브 메뉴 구조
- 📱 모바일 특화 페이지
- 🔐 인증 관련 페이지
- 👨‍💼 관리자 페이지

#### [🧩 COMPONENT_ARCHITECTURE.md](/COMPONENT_ARCHITECTURE.md)
> **컴포넌트 시스템 설계**
- 📦 12개 카테고리 컴포넌트 분류
- 🎨 50+ 컴포넌트 상세 설계
- 📝 TypeScript 인터페이스 정의
- 🔧 컴포넌트 사용 가이드라인
- 📚 외부 라이브러리 통합 전략

#### [🚀 USER_JOURNEY_FLOWS.md](/USER_JOURNEY_FLOWS.md)
> **사용자 경험 설계**
- 🎭 4개 사용자 페르소나 정의
- 🗺️ 핵심 사용자 여정 맵핑
- 🎯 주요 사용 시나리오
- 🔄 상호작용 패턴
- 📱 디바이스별 인터랙션
- 🎮 게임화 요소

#### [🧭 NAVIGATION_INFORMATION_ARCHITECTURE.md](/NAVIGATION_INFORMATION_ARCHITECTURE.md)
> **정보 구조 및 내비게이션**
- 🗂️ 정보 아키텍처 계층
- 🎨 내비게이션 시스템 설계
- 🔍 검색 시스템 구조
- 📍 URL 구조 및 라우팅
- ⌨️ 키보드 내비게이션
- 🌐 다국어 내비게이션

#### [🔄 DATA_FLOW_STATE_MANAGEMENT.md](/DATA_FLOW_STATE_MANAGEMENT.md)
> **데이터 아키텍처 설계**
- 📊 데이터 소스 계층
- 🔄 상태 관리 아키텍처
- 🚀 실시간 데이터 플로우
- 🗄️ Supabase 통합 설계
- 📦 캐싱 전략
- 🔌 WebSocket 구현

---

### 📋 2. 구현 계획 문서

#### [✅ IMPLEMENTATION_CHECKLIST.md](/IMPLEMENTATION_CHECKLIST.md)
> **단계별 구현 체크리스트**
- 📋 15개 Phase 구현 단계
- ✔️ 200+ 세부 작업 항목
- 🎯 우선순위 매트릭스
- 📊 진행 상황 추적
- 🛠️ 개발 명령어 모음

#### [💻 CODE_GENERATION_PLAN.md](/CODE_GENERATION_PLAN.md)
> **코드 생성 준비 계획**
- 🔨 즉시 생성 가능한 코드
- 📁 프로젝트 구조 스크립트
- 🗄️ 데이터베이스 스키마 SQL
- 🎨 디자인 시스템 코드
- 🧩 Core 컴포넌트 코드
- 🔄 상태 관리 Store 코드

#### [🗺️ DEVELOPMENT_ROADMAP.md](/DEVELOPMENT_ROADMAP.md)
> **개발 로드맵**
- 📅 10주 개발 일정
- 🎯 주요 마일스톤
- 📊 진행 상황 대시보드
- ⚠️ 리스크 관리
- 🚀 즉시 시작 가능한 작업

---

### 📊 3. 요약 문서

#### [📋 STOCKMIND_PLANNING_SUMMARY.md](/STOCKMIND_PLANNING_SUMMARY.md)
> **종합 기획 요약서**
- 🎯 프로젝트 개요
- 🏗️ 기술 스택
- 💰 수익 모델
- 📈 성공 지표
- 🔐 보안 및 컴플라이언스

#### [📚 INDEX.md](/INDEX.md) *(현재 문서)*
> **프로젝트 문서 인덱스**
- 📁 전체 문서 구조
- 🔗 빠른 네비게이션
- 🚀 Quick Start 가이드

---

## 🚀 Quick Start Guide

### 1️⃣ 기획 문서 읽기 순서
1. `STOCKMIND_PLANNING_SUMMARY.md` - 전체 개요 파악
2. `SITE_ARCHITECTURE.md` - 사이트 구조 이해
3. `USER_JOURNEY_FLOWS.md` - 사용자 경험 이해

### 2️⃣ 개발 시작하기
1. `IMPLEMENTATION_CHECKLIST.md` - 작업 목록 확인
2. `CODE_GENERATION_PLAN.md` - 코드 복사 및 사용
3. `DEVELOPMENT_ROADMAP.md` - 일정 확인

### 3️⃣ 즉시 실행 명령어
```bash
# 프로젝트 생성
npx create-next-app@latest stock-mind --typescript --tailwind --app

# 패키지 설치
cd stock-mind
npm install @supabase/supabase-js zustand @tanstack/react-query

# 개발 서버 실행
npm run dev
```

---

## 📊 문서 통계

| 카테고리 | 문서 수 | 총 라인 수 | 주요 내용 |
|---------|---------|-----------|-----------|
| **기획/설계** | 6개 | ~5,000줄 | 아키텍처, 페이지, 컴포넌트, UX |
| **구현 계획** | 3개 | ~3,000줄 | 체크리스트, 코드, 로드맵 |
| **요약** | 1개 | ~500줄 | 전체 프로젝트 요약 |
| **총계** | **10개** | **~8,500줄** | 완전한 프로젝트 문서 |

---

## 🎯 핵심 기능 요약

### 실시간 기능
- 🔴 실시간 주가 업데이트 (WebSocket)
- 📊 라이브 차트 (TradingView)
- 🔔 실시간 알림 시스템
- 🔄 Supabase Realtime 구독

### AI 분석
- 🤖 Claude API 통합
- 📈 종합 투자 분석
- 📊 AI 점수 (1-10)
- 📝 분석 이력 관리

### 포트폴리오
- 💼 포트폴리오 관리
- 📊 수익률 분석
- 🔄 리밸런싱 제안
- 📝 거래 내역 추적

---

## 🛠️ 기술 스택

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** (상태 관리)
- **React Query** (서버 상태)

### Backend
- **Supabase** (PostgreSQL + Realtime)
- **Claude API** (AI 분석)
- **WebSocket** (실시간 데이터)

### DevOps
- **Vercel** (호스팅)
- **GitHub Actions** (CI/CD)
- **Sentry** (에러 추적)

---

## 📈 프로젝트 진행 현황

### ✅ 완료 (100%)
- [x] 사이트 아키텍처 설계
- [x] 페이지 구조 설계
- [x] 컴포넌트 설계
- [x] 사용자 플로우 설계
- [x] 데이터 아키텍처 설계
- [x] 구현 체크리스트 작성
- [x] 코드 생성 계획 작성

### 🚧 진행 중 (0%)
- [ ] 프로젝트 초기화
- [ ] 데이터베이스 설정
- [ ] 컴포넌트 개발
- [ ] 페이지 구현
- [ ] API 통합
- [ ] 테스트 및 배포

---

## 📞 문의 및 지원

프로젝트 관련 문의사항이나 추가 문서가 필요한 경우:
1. 관련 MD 파일 참조
2. `IMPLEMENTATION_CHECKLIST.md`의 해당 Phase 확인
3. `CODE_GENERATION_PLAN.md`에서 코드 템플릿 확인

---

## 🎉 시작하기

**지금 바로 시작하세요!**
1. 📖 문서를 순서대로 읽기
2. 💻 `CODE_GENERATION_PLAN.md`의 코드 복사
3. ✅ `IMPLEMENTATION_CHECKLIST.md` 따라가기
4. 🚀 StockMind 플랫폼 구축!

---

*마지막 업데이트: 2024년 1월*
*총 문서: 10개 | 총 라인: ~8,500줄*