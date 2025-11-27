# StockMind - AI 기반 주식 분석 플랫폼

## 📋 프로젝트 개요

StockMind는 AI 기술을 활용한 종합 주식 분석 플랫폼입니다. 실시간 주가 데이터, AI 분석, 포트폴리오 관리, 알림 시스템 등을 제공하여 투자자들이 더 나은 투자 결정을 내릴 수 있도록 도와줍니다.

## ✨ 주요 기능

### 🔴 실시간 데이터
- 실시간 주가 업데이트 (WebSocket)
- 실시간 시장 지수 모니터링
- 라이브 차트 및 기술적 지표

### 🧠 AI 분석
- AI 기반 주식 추천 시스템
- 종합 점수 (1-10) 및 신뢰도
- 기술적/기본적 분석 통합
- 위험도 평가 및 기회 분석

### 📊 차트 & 분석
- 인터랙티브 주가 차트 (라인/캔들스틱)
- 기술적 지표 (RSI, MACD, 이동평균)
- 거래량 분석
- 다양한 시간대 분석

### 🔔 알림 시스템
- 가격 알림 (상승/하락)
- 변동률 알림
- 거래량 급증 알림
- AI 신호 알림

### 💼 포트폴리오 관리
- 보유 종목 추적
- 수익률 계산
- 포트폴리오 분석
- 거래 내역 관리

### 👤 사용자 기능
- 관심종목 관리
- 개인화 설정
- 다크/라이트 테마
- 구독 관리

## 🛠 기술 스택

### Frontend
- **Next.js 15** - React 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 스타일링
- **Recharts** - 차트 라이브러리
- **Zustand** - 상태 관리
- **React Hook Form** - 폼 관리

### Backend
- **Next.js API Routes** - 서버리스 API
- **WebSocket Server** - 실시간 데이터
- **Node.js** - 런타임

### 데이터베이스 & 인증
- **Supabase** - 데이터베이스 및 인증
- **PostgreSQL** - 관계형 데이터베이스

### 외부 API
- **Alpha Vantage** - 주식 데이터
- **IEX Cloud** - 실시간 데이터
- **OpenAI** - AI 분석

## 🚀 시작하기

### 사전 요구사항

- Node.js 18.0 이상
- npm 또는 yarn
- Git

### 설치

1. **저장소 클론**
```bash
git clone https://github.com/your-username/stock-mind.git
cd stock-mind
```

2. **의존성 설치**
```bash
npm install
# 또는
yarn install
```

3. **환경 변수 설정**
```bash
cp .env.example .env.local
```

`.env.local` 파일을 편집하여 필요한 API 키를 설정하세요:

```env
# 데이터베이스
DATABASE_URL="your-database-url"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"

# 주식 데이터 API
ALPHA_VANTAGE_API_KEY="your-api-key"
IEX_CLOUD_API_KEY="your-api-key"

# AI 서비스
OPENAI_API_KEY="your-openai-api-key"
```

4. **개발 서버 실행**

전체 스택 (Web + WebSocket):
```bash
npm run dev:full
```

또는 개별 실행:
```bash
# 웹 서버
npm run dev

# WebSocket 서버 (별도 터미널)
npm run websocket
```

5. **브라우저에서 접속**
```
http://localhost:3002
```

## 📁 프로젝트 구조

```
stock-mind/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API 라우트
│   │   ├── (pages)/           # 페이지 컴포넌트
│   │   └── globals.css        # 전역 스타일
│   ├── components/            # React 컴포넌트
│   │   ├── layout/           # 레이아웃 컴포넌트
│   │   ├── stock/            # 주식 관련 컴포넌트
│   │   └── ui/               # 공통 UI 컴포넌트
│   ├── lib/                   # 유틸리티 함수
│   ├── stores/               # Zustand 스토어
│   ├── server/               # WebSocket 서버
│   └── types/                # TypeScript 타입 정의
├── public/                   # 정적 파일
├── docs/                     # 문서
└── package.json
```

## 🔧 주요 스크립트

```bash
# 개발 서버 실행
npm run dev

# WebSocket 서버 실행
npm run websocket

# 전체 개발 환경 실행
npm run dev:full

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 타입 체크
npm run typecheck

# 린트 검사
npm run lint
```

## 📊 API 엔드포인트

### 주식 데이터
- `GET /api/stocks/[ticker]` - 특정 주식 상세 정보
- `GET /api/market` - 시장 데이터 및 주식 목록

### AI 분석
- `GET /api/ai-analysis/[ticker]` - AI 분석 결과
- `POST /api/ai-analysis/[ticker]` - AI 분석 요청

### 실시간 데이터
- WebSocket: `ws://localhost:3004` - 실시간 가격 업데이트

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: `#3B82F6` (파란색)
- **Success (Bullish)**: `#10B981` (초록색)
- **Danger (Bearish)**: `#EF4444` (빨간색)
- **Warning**: `#F59E0B` (주황색)
- **Background**: `#0A0A0A` (다크)

### 타이포그래피
- **Font Family**: Inter, system-ui, sans-serif
- **Font Sizes**: 12px ~ 48px (Tailwind 스케일)

## 🔐 보안

- HTTPS 강제 적용
- API 키 환경 변수 관리
- CORS 설정
- 입력 데이터 검증
- XSS 및 CSRF 보호

## 📱 반응형 디자인

- **Mobile First** 접근법
- **Breakpoints**:
  - Mobile: 320px ~ 768px
  - Tablet: 768px ~ 1024px
  - Desktop: 1024px+

## 📈 성능 최적화

- **이미지 최적화**: Next.js Image 컴포넌트
- **코드 분할**: 동적 import 사용
- **캐싱**: API 응답 캐싱
- **번들 분석**: webpack-bundle-analyzer

## 🌍 국제화

현재 한국어를 지원하며, 향후 다국어 지원 예정:
- 한국어 (ko)
- 영어 (en) - 계획 중

## 🚀 배포

### Vercel 배포
```bash
npm run build
vercel --prod
```

### Docker 배포
```bash
docker build -t stock-mind .
docker run -p 3000:3000 stock-mind
```

## 🤝 기여하기

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 📞 지원

- **이슈 리포팅**: [GitHub Issues](https://github.com/your-username/stock-mind/issues)
- **문의**: your-email@example.com
- **문서**: [Wiki](https://github.com/your-username/stock-mind/wiki)

## 🔮 로드맵

### Phase 1 (완료)
- ✅ 기본 UI/UX 구현
- ✅ 실시간 데이터 연동
- ✅ AI 분석 기능
- ✅ 포트폴리오 관리
- ✅ 알림 시스템

### Phase 2 (계획 중)
- 🔄 소셜 기능 (커뮤니티)
- 🔄 고급 차트 분석
- 🔄 백테스팅 도구
- 🔄 뉴스 감정 분석

### Phase 3 (향후)
- 📋 옵션 거래 지원
- 📋 암호화폐 지원
- 📋 AI 알고리즘 거래
- 📋 모바일 앱

---

**StockMind**로 더 스마트한 투자를 시작하세요! 🚀📈