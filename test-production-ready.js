#!/usr/bin/env node

/**
 * StockMind 프로덕션 준비 상태 종합 테스트
 * 모든 핵심 기능과 서비스의 정상 작동을 검증합니다.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

class ProductionReadinessTest {
  constructor() {
    this.results = {
      passed: 0,
      failed: 0,
      tests: []
    };
    this.baseUrl = process.env.TEST_URL || 'http://localhost:3002';
    this.wsUrl = process.env.WS_URL || 'ws://localhost:3004';
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const colors = {
      info: '\x1b[36m',
      success: '\x1b[32m',
      error: '\x1b[31m',
      warning: '\x1b[33m',
      reset: '\x1b[0m'
    };
    console.log(`${colors[type]}[${timestamp}] ${message}${colors.reset}`);
  }

  async test(name, testFn) {
    try {
      this.log(`Testing: ${name}`, 'info');
      await testFn();
      this.results.passed++;
      this.results.tests.push({ name, status: 'PASS' });
      this.log(`✅ PASS: ${name}`, 'success');
    } catch (error) {
      this.results.failed++;
      this.results.tests.push({ name, status: 'FAIL', error: error.message });
      this.log(`❌ FAIL: ${name} - ${error.message}`, 'error');
    }
  }

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async httpRequest(url, options = {}) {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(url, {
      timeout: 10000,
      ...options
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return response;
  }

  // 1. 파일 구조 검증
  async testFileStructure() {
    const requiredFiles = [
      'package.json',
      'next.config.ts',
      'Dockerfile',
      'docker-compose.yml',
      'src/app/layout.tsx',
      'src/app/page.tsx',
      'src/middleware.ts',
      'src/server/websocket-server.js',
      'DEPLOYMENT_GUIDE.md'
    ];

    for (const file of requiredFiles) {
      if (!fs.existsSync(path.join(process.cwd(), file))) {
        throw new Error(`Missing required file: ${file}`);
      }
    }
  }

  // 2. 의존성 검증
  async testDependencies() {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const requiredDeps = ['next', 'react', 'react-dom'];
    
    for (const dep of requiredDeps) {
      if (!packageJson.dependencies[dep] && !packageJson.devDependencies[dep]) {
        throw new Error(`Missing required dependency: ${dep}`);
      }
    }
  }

  // 3. 빌드 테스트
  async testBuild() {
    try {
      execSync('npm run build', { stdio: 'pipe' });
      
      // 빌드 결과물 확인
      const buildFiles = [
        '.next/BUILD_ID',
        '.next/static',
        '.next/server'
      ];
      
      for (const file of buildFiles) {
        if (!fs.existsSync(file)) {
          throw new Error(`Build artifact missing: ${file}`);
        }
      }
    } catch (error) {
      throw new Error(`Build failed: ${error.message}`);
    }
  }

  // 4. API 엔드포인트 테스트
  async testAPIEndpoints() {
    const endpoints = [
      '/api/market',
      '/api/stocks/AAPL',
      '/api/ai-analysis/AAPL'
    ];

    for (const endpoint of endpoints) {
      const response = await this.httpRequest(`${this.baseUrl}${endpoint}`);
      const data = await response.json();
      
      if (!data || typeof data !== 'object') {
        throw new Error(`Invalid response from ${endpoint}`);
      }
    }
  }

  // 5. 페이지 라우팅 테스트
  async testPageRoutes() {
    const routes = [
      '/',
      '/login',
      '/register',
      '/market',
      '/portfolio',
      '/watchlist',
      '/settings',
      '/admin'
    ];

    for (const route of routes) {
      const response = await this.httpRequest(`${this.baseUrl}${route}`);
      const contentType = response.headers.get('content-type');
      
      if (!contentType || !contentType.includes('text/html')) {
        throw new Error(`Invalid content type for ${route}: ${contentType}`);
      }
    }
  }

  // 6. WebSocket 연결 테스트
  async testWebSocketConnection() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      const timeout = setTimeout(() => {
        ws.close();
        reject(new Error('WebSocket connection timeout'));
      }, 5000);

      ws.on('open', () => {
        clearTimeout(timeout);
        
        // 구독 테스트
        ws.send(JSON.stringify({
          type: 'subscribe',
          ticker: 'AAPL'
        }));
        
        setTimeout(() => {
          ws.close();
          resolve();
        }, 1000);
      });

      ws.on('error', (error) => {
        clearTimeout(timeout);
        reject(new Error(`WebSocket error: ${error.message}`));
      });
    });
  }

  // 7. 보안 헤더 검증
  async testSecurityHeaders() {
    const response = await this.httpRequest(this.baseUrl);
    const requiredHeaders = [
      'x-frame-options',
      'x-content-type-options',
      'referrer-policy'
    ];

    for (const header of requiredHeaders) {
      if (!response.headers.get(header)) {
        throw new Error(`Missing security header: ${header}`);
      }
    }
  }

  // 8. 미들웨어 테스트 (Rate Limiting)
  async testRateLimiting() {
    const requests = [];
    
    // 짧은 시간에 많은 요청 보내기
    for (let i = 0; i < 5; i++) {
      requests.push(
        this.httpRequest(`${this.baseUrl}/api/market`).catch(e => e)
      );
    }
    
    const results = await Promise.all(requests);
    const successCount = results.filter(r => r.status !== 429).length;
    
    if (successCount === results.length) {
      this.log('⚠️  Rate limiting may not be properly configured', 'warning');
    }
  }

  // 9. SEO 메타데이터 검증
  async testSEOMetadata() {
    const response = await this.httpRequest(this.baseUrl);
    const html = await response.text();
    
    const requiredMeta = [
      '<title>',
      '<meta name="description"',
      '<meta property="og:title"',
      '<meta property="og:description"',
      '<meta name="twitter:card"'
    ];
    
    for (const meta of requiredMeta) {
      if (!html.includes(meta)) {
        throw new Error(`Missing SEO metadata: ${meta}`);
      }
    }
  }

  // 10. 환경 변수 검증
  async testEnvironmentVariables() {
    const requiredEnvVars = [
      'NEXT_PUBLIC_APP_URL',
      'NEXT_PUBLIC_WS_URL'
    ];
    
    for (const envVar of requiredEnvVars) {
      if (!process.env[envVar]) {
        this.log(`⚠️  Environment variable not set: ${envVar}`, 'warning');
      }
    }
  }

  // 11. Docker 설정 검증
  async testDockerConfiguration() {
    const dockerFiles = ['Dockerfile', 'docker-compose.yml', '.dockerignore'];
    
    for (const file of dockerFiles) {
      if (!fs.existsSync(file)) {
        throw new Error(`Missing Docker file: ${file}`);
      }
    }
    
    // Dockerfile 내용 검증
    const dockerfile = fs.readFileSync('Dockerfile', 'utf8');
    if (!dockerfile.includes('FROM node:') || !dockerfile.includes('EXPOSE')) {
      throw new Error('Dockerfile appears to be incomplete');
    }
  }

  // 12. 성능 테스트 (기본)
  async testBasicPerformance() {
    const startTime = Date.now();
    await this.httpRequest(this.baseUrl);
    const responseTime = Date.now() - startTime;
    
    if (responseTime > 3000) {
      throw new Error(`Slow response time: ${responseTime}ms (expected < 3000ms)`);
    }
    
    this.log(`Response time: ${responseTime}ms`, 'info');
  }

  // 메인 테스트 실행
  async run() {
    this.log('🚀 Starting StockMind Production Readiness Test', 'info');
    this.log(`Base URL: ${this.baseUrl}`, 'info');
    this.log(`WebSocket URL: ${this.wsUrl}`, 'info');
    this.log('', 'info');

    await this.test('File Structure', () => this.testFileStructure());
    await this.test('Dependencies', () => this.testDependencies());
    await this.test('Build Process', () => this.testBuild());
    await this.test('API Endpoints', () => this.testAPIEndpoints());
    await this.test('Page Routes', () => this.testPageRoutes());
    await this.test('WebSocket Connection', () => this.testWebSocketConnection());
    await this.test('Security Headers', () => this.testSecurityHeaders());
    await this.test('Rate Limiting', () => this.testRateLimiting());
    await this.test('SEO Metadata', () => this.testSEOMetadata());
    await this.test('Environment Variables', () => this.testEnvironmentVariables());
    await this.test('Docker Configuration', () => this.testDockerConfiguration());
    await this.test('Basic Performance', () => this.testBasicPerformance());

    // 결과 요약
    this.log('', 'info');
    this.log('📊 Test Results Summary:', 'info');
    this.log(`✅ Passed: ${this.results.passed}`, 'success');
    this.log(`❌ Failed: ${this.results.failed}`, this.results.failed > 0 ? 'error' : 'info');
    this.log(`📋 Total: ${this.results.tests.length}`, 'info');

    if (this.results.failed > 0) {
      this.log('', 'info');
      this.log('🔍 Failed Tests:', 'error');
      this.results.tests
        .filter(test => test.status === 'FAIL')
        .forEach(test => {
          this.log(`  • ${test.name}: ${test.error}`, 'error');
        });
    }

    this.log('', 'info');
    if (this.results.failed === 0) {
      this.log('🎉 All tests passed! StockMind is production ready! 🚀', 'success');
      process.exit(0);
    } else {
      this.log('⚠️  Some tests failed. Please review and fix the issues before deployment.', 'warning');
      process.exit(1);
    }
  }
}

// 스크립트 실행
if (require.main === module) {
  const tester = new ProductionReadinessTest();
  tester.run().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = ProductionReadinessTest;