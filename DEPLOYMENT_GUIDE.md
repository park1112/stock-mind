# StockMind 배포 가이드

## 📋 목차
1. [프로젝트 개요](#프로젝트-개요)
2. [로컬 개발 환경 설정](#로컬-개발-환경-설정)
3. [프로덕션 배포](#프로덕션-배포)
4. [모니터링 및 유지보수](#모니터링-및-유지보수)
5. [트러블슈팅](#트러블슈팅)

## 🎯 프로젝트 개요

**StockMind**는 AI 기반 실시간 주식 분석 플랫폼입니다.

### 주요 기능
- ✅ 실시간 주식 가격 모니터링
- ✅ AI 기반 주식 분석 및 예측
- ✅ 개인화된 포트폴리오 관리
- ✅ 실시간 알림 시스템
- ✅ 반응형 웹 디자인 (모바일/데스크톱)

### 기술 스택
- **Frontend**: Next.js 15, React 18, TypeScript
- **Backend**: Next.js API Routes, WebSocket Server
- **Database**: PostgreSQL, Redis
- **Analytics**: Google Analytics
- **Containerization**: Docker, Docker Compose
- **Styling**: Tailwind CSS

## 🔧 로컬 개발 환경 설정

### 1. 시스템 요구사항
```bash
Node.js: v18.18.0+
npm: v9.0.0+
Docker: v20.0.0+
Docker Compose: v2.0.0+
```

### 2. 프로젝트 클론 및 의존성 설치
```bash
git clone <repository-url>
cd stock-mind
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 변수들을 설정하세요:

```bash
# 필수 환경 변수
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXT_PUBLIC_WS_URL=ws://localhost:3004

# 외부 API 키 (선택사항)
NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY=your_api_key_here
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_ga_id_here

# 보안 설정
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW=15

# 데이터베이스 (Docker Compose 사용시 자동 설정)
DATABASE_URL=postgresql://stockmind:password@localhost:5432/stockmind
REDIS_URL=redis://localhost:6379
```

### 4. 개발 서버 실행
```bash
# 개발 서버 실행 (Next.js)
npm run dev

# WebSocket 서버 실행 (별도 터미널)
node src/server/websocket-server.js
```

서버가 실행되면 다음 주소로 접근할 수 있습니다:
- **웹 애플리케이션**: http://localhost:3002
- **WebSocket 서버**: ws://localhost:3004

## 🚀 프로덕션 배포

### Option 1: Docker Compose (권장)

#### 1. 프로덕션 환경 변수 설정
`.env.production` 파일 생성:
```bash
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_WS_URL=wss://your-domain.com:3004
DATABASE_URL=postgresql://stockmind:secure_password@postgres:5432/stockmind
REDIS_URL=redis://redis:6379
RATE_LIMIT_MAX=1000
RATE_LIMIT_WINDOW=15
```

#### 2. 빌드 및 배포
```bash
# 프로덕션 빌드
npm run build

# Docker Compose로 전체 스택 실행
docker-compose up -d

# 로그 확인
docker-compose logs -f
```

#### 3. 서비스 확인
```bash
# 컨테이너 상태 확인
docker-compose ps

# 애플리케이션 헬스체크
curl http://localhost:3002/api/market
```

### Option 2: 수동 배포

#### 1. 프로덕션 빌드
```bash
npm run build
npm run start
```

#### 2. 프로세스 관리 (PM2 권장)
```bash
# PM2 설치
npm install -g pm2

# 애플리케이션 시작
pm2 start npm --name "stockmind" -- start
pm2 start "node src/server/websocket-server.js" --name "stockmind-ws"

# PM2 상태 확인
pm2 status
pm2 logs
```

### Option 3: 클라우드 배포

#### Vercel 배포
```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel --prod

# 환경 변수 설정
vercel env add NEXT_PUBLIC_APP_URL production
```

#### AWS/GCP/Azure
- Docker 이미지 빌드 후 컨테이너 서비스 사용
- Load Balancer와 Auto Scaling 설정
- RDS/Cloud SQL/Azure Database 연동

## 📊 모니터링 및 유지보수

### 1. 애플리케이션 모니터링
```javascript
// src/lib/analytics.ts에서 설정된 모니터링
- Google Analytics 연동
- Performance API를 통한 성능 측정
- 사용자 행동 추적
- 에러 로깅
```

### 2. 서버 모니터링
```bash
# Docker 환경에서 리소스 사용량 확인
docker stats

# 로그 모니터링
docker-compose logs -f --tail=100

# PM2 환경에서
pm2 monit
```

### 3. 데이터베이스 모니터링
```sql
-- PostgreSQL 성능 확인
SELECT * FROM pg_stat_activity;

-- 연결 상태 확인
SELECT count(*) FROM pg_stat_activity;
```

### 4. 정기 백업
```bash
# 데이터베이스 백업
docker-compose exec postgres pg_dump -U stockmind stockmind > backup_$(date +%Y%m%d).sql

# 복원
docker-compose exec -i postgres psql -U stockmind stockmind < backup_20241211.sql
```

## 🛠 트러블슈팅

### 일반적인 문제들

#### 1. 포트 충돌
```bash
# 포트 사용 확인
lsof -i :3002
lsof -i :3004

# 프로세스 종료
kill -9 <PID>
```

#### 2. Docker 빌드 실패
```bash
# Docker 캐시 클리어
docker system prune -a

# 새로 빌드
docker-compose build --no-cache
```

#### 3. WebSocket 연결 실패
```bash
# WebSocket 서버 상태 확인
curl -i -N \
     -H "Connection: Upgrade" \
     -H "Upgrade: websocket" \
     -H "Sec-WebSocket-Key: SGVsbG8sIHdvcmxkIQ==" \
     -H "Sec-WebSocket-Version: 13" \
     http://localhost:3004
```

#### 4. 메모리 부족
```bash
# Node.js 힙 메모리 증가
NODE_OPTIONS="--max_old_space_size=4096" npm start

# Docker 메모리 제한 증가 (docker-compose.yml에서)
deploy:
  resources:
    limits:
      memory: 2G
```

### 성능 최적화

#### 1. 번들 크기 분석
```bash
# 번들 분석기 실행
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

#### 2. 이미지 최적화
- WebP/AVIF 포맷 사용
- Next.js Image 컴포넌트 활용
- CDN 연동

#### 3. 캐싱 전략
- Redis를 이용한 API 응답 캐싱
- 정적 파일 CDN 캐싱
- 브라우저 캐시 최적화

## 📞 지원 및 문의

문제가 발생하거나 추가 기능이 필요한 경우:

1. **GitHub Issues** - 버그 리포트 및 기능 요청
2. **문서** - README.md 및 코드 주석 참조
3. **로그 분석** - 에러 로그 확인 및 디버깅

---

**마지막 업데이트**: 2024년 12월
**버전**: 1.0.0
**상태**: 프로덕션 준비 완료 ✅